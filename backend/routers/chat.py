from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field
import os
import urllib.request
import urllib.parse
import json
import time
from data.content import CONTACT_DATA, LEADERSHIP
from routers.payments import SUBSCRIPTION_CATALOGUE
from routers.submissions import _client_ip, _rate_limited

router = APIRouter(prefix="/api", tags=["chat"])

# Each call costs money, so cap both the size and the rate.
CHAT_RATE_LIMIT = 20

class ChatMessage(BaseModel):
    message: str = Field(max_length=1000)


def clean_chat_reply(reply: str) -> str:
    """Keep chatbot output readable in the plain-text frontend bubble."""
    return reply.replace("**", "")

"""
================================================================================
SUPABASE PGVECTOR DATABASE SET UP (FOR PRODUCTION / BIGROCK DEPLOYMENT)
================================================================================
Execute the following SQL queries inside your Supabase SQL Editor:

-- 1. Enable the pgvector extension to store vector embeddings
create extension if not exists vector;

-- 2. Create the documents table
create table if not exists documents (
  id bigserial primary key,
  content text not null,               -- Text chunk content
  metadata jsonb,                     -- File metadata (e.g. source, page)
  embedding vector(1536)              -- Vector embedding (match text-embedding-3-small or text-embedding-004)
);

-- 3. Create a Remote Procedure Call (RPC) database function for similarity search
create or replace function match_documents (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by documents.embedding <=> query_embedding
  limit match_count;
end;
$$;
================================================================================
"""

def get_embedding(text: str) -> list:
    """
    Generate a 1536-dimensional vector embedding for the query string.
    Supports Google Gemini (text-embedding-004) and OpenAI (text-embedding-3-small)
    endpoints dynamically depending on the API keys configured in .env.
    """
    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()

    # 1. Fallback to OpenAI Embedding API if key is present
    if openai_key:
        try:
            url = "https://api.openai.com/v1/embeddings"
            headers = {
                "Authorization": f"Bearer {openai_key}",
                "Content-Type": "application/json"
            }
            payload = {
                "input": text,
                "model": "text-embedding-3-small"
            }
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers=headers,
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=5) as response:
                res = json.loads(response.read().decode("utf-8"))
                return res["data"][0]["embedding"]
        except Exception:
            pass

    # 2. Default to Google Gemini Embedding API
    if gemini_key:
        try:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key={gemini_key}"
            headers = {"Content-Type": "application/json"}
            payload = {
                "model": "models/text-embedding-004",
                "content": {"parts": [{"text": text}]}
            }
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers=headers,
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=5) as response:
                res = json.loads(response.read().decode("utf-8"))
                embedding_values = res["embedding"]["values"]
                
                # text-embedding-004 defaults to 768 dimensions. 
                # If your Supabase pgvector column is set to 1536 (standard), pad with zeros.
                if len(embedding_values) == 768:
                    embedding_values += [0.0] * 768
                return embedding_values
        except Exception:
            pass

    return None

def query_supabase_vectors(embedding: list) -> str:
    """
    Perform a Remote Procedure Call (RPC) semantic search vector lookup
    against the pgvector table in Supabase via serverless POST REST API.
    """
    sb_url = os.environ.get("SUPABASE_URL", "").strip()
    sb_key = os.environ.get("SUPABASE_KEY", "").strip()
    if not sb_url or not sb_key or not embedding:
        return None

    try:
        url = f"{sb_url}/rest/v1/rpc/match_documents"
        headers = {
            "apikey": sb_key,
            "Authorization": f"Bearer {sb_key}",
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
        payload = {
            "query_embedding": embedding,
            "match_threshold": 0.35, # Cosine similarity threshold
            "match_count": 4
        }
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers=headers,
            method="POST"
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            documents = json.loads(response.read().decode("utf-8"))
            chunks = [doc.get("content", "") for doc in documents if doc.get("content")]
            if chunks:
                return "\n\n".join(chunks)
    except Exception:
        pass

    return None

def get_local_context(query: str) -> str:
    """
    Local keyword RAG context retriever. Searches static data in content.py 
    to retrieve relevant builders association details.
    """
    q = query.lower()
    context_parts = []
    
    # 1. Check foundation / history
    if "founded" in q or "history" in q or "1941" in q or "start" in q or "jackson" in q or "how old" in q:
        context_parts.append(
            "BAI was founded in 1941 under the guidance of Brig. C.V.S. Jackson of Military Engineering Services, Pune. "
            "It started with 250 members and 3 Centres. The office was constructured and named 'Jackson Hut', which stands today as a monument in Pune."
        )
    
    # 2. Check Chairman / Leadership
    if "chairman" in q or "president" in q or "gujar" in q or "who is leading" in q or "ajay" in q or "leader" in q:
        pres = LEADERSHIP.get("president", {})
        context_parts.append(
            f"The Chairman of BAI for 2026-27 is {pres.get('name', 'Ajay Gujar')}. "
            "He welcomes all builders and developers. The Vice Chairman is Rajaram Hajare."
        )
        
    # 3. Check stats
    if "member" in q or "how many" in q or "count" in q or "statistics" in q:
        context_parts.append(
            "BAI has 25,000+ members across 264+ centres in India."
        )
        
    # 4. Membership application and fees, WBSC, events
    if "member" in q or "join" in q or "fee" in q or "register" in q:
        fees = "; ".join(
            f"{plan['label']}: Rs {plan['amount_paise'] // 100:,}"
            for key, plan in SUBSCRIPTION_CATALOGUE.items() if key != "wbsc_entry"
        )
        context_parts.append(
            f"To join, use the Membership page of this website. Fees: {fees}. "
            "Payment is by Demand Draft or NEFT."
        )

    if "wbsc" in q or "award" in q or "competition" in q or "well built" in q:
        fee = SUBSCRIPTION_CATALOGUE["wbsc_entry"]["amount_paise"] // 100
        context_parts.append(
            "WBSC, the Well Built Structure Competition, is BAI Pune Centre's recognition programme for construction "
            f"excellence, now in its 30th edition. The 2026 entry fee is Rs {fee:,} per entry including GST. "
            "Details and forms are on the WBSC Awards page."
        )

    if "event" in q or "seminar" in q or "workshop" in q or "site visit" in q:
        context_parts.append(
            "BAI Pune Centre holds technical seminars, workshops, site visits, networking meets and an annual "
            "convention. Dates are on the Events page."
        )

    # 5. Check publications / ICJ
    if "publication" in q or "journal" in q or "magazine" in q or "icj" in q or "construction book" in q:
        context_parts.append(
            "BAI publishes the official monthly journal 'Indian Construction' featuring cost indices, steel prices, cement price trends, "
            "and legal circular updates. Copies and subscriptions are available through the BAI Pune Centre office."
        )

    # 5a. Check RERA services
    if "rera" in q:
        context_parts.append(
            "BAI Pune Centre runs a RERA Services desk for members (MahaRERA project and agent registration, quarterly compliance, "
            "Form 1/2/3 certification, extensions, complaints guidance), listed on the BAI Services page."
        )

    # 6. Check machinery / renting / wheeling / dealing
    if "machinery" in q or "rent" in q or "jcb" in q or "equipment" in q or "wheeling" in q or "excavator" in q:
        context_parts.append(
            "BAI hosts a 'Wheeling & Dealing' machinery exchange directory where members can search for loaders, concrete pumps, "
            "cranes, and excavators, or post their own rental requirements using the member list posting forms."
        )
        
    # Default fallback context
    if not context_parts:
        context_parts.append(
            "Builders Association of India (BAI) is the apex national body of civil engineering construction companies and real estate developers, founded in 1941."
        )
        
    office = CONTACT_DATA["office"]
    context_parts.append(
        f"BAI Pune Centre office: {office['address']} Phone: {', '.join(office['tel'])}. Email: {office['email']}."
    )
    return " ".join(context_parts)

@router.post("/chat")
def handle_chat_query(payload: ChatMessage, request: Request):
    user_query = payload.message.strip()
    if not user_query:
        raise HTTPException(status_code=400, detail="Empty query message")

    api_key = os.environ.get("GROQ_API_KEY", "").strip()
    if not api_key:
        raise HTTPException(status_code=503, detail="AI chat is not configured.")
    if _rate_limited(f"chat:{_client_ip(request)}", time.time(), CHAT_RATE_LIMIT):
        raise HTTPException(status_code=429, detail="Too many messages. Please try again later.")

    groq_model = os.environ.get("GROQ_MODEL", "").strip() or "openai/gpt-oss-120b"
    
    # 1. Retrieve RAG context: Try Supabase vector matching first
    context = None
    embedding = get_embedding(user_query)
    if embedding:
        context = query_supabase_vectors(embedding)
        
    # 2. Fall back to local keyword matcher if Supabase returns nothing or is not configured
    if not context:
        context = get_local_context(user_query)
        source_label = "Supabase Vector (Fallback to Local)" if embedding else "Local Keyword RAG"
    else:
        source_label = "Supabase Vector pgvector RAG"

    # 3. Generative RAG call. On failure the widget answers from its own canned replies.
    try:
        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            # Groq's firewall rejects urllib's default agent.
            "User-Agent": "BAI-Portal/1.0"
        }

        system_prompt = (
            "You are the website assistant of the Builders Association of India (BAI) Pune Centre. "
            "Answer only from the context below. Never use outside knowledge, and never guess or add details. "
            "If the context does not answer the question, say you do not have that information and give the "
            "Pune Centre office phone and email from the context. Be polite, concise, and respond in plain text. "
            "Do not use markdown bold markers or asterisks for emphasis.\n\n"
            f"Context: {context}"
        )

        data = {
            "model": groq_model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_query}
            ]
        }

        req = urllib.request.Request(
            url,
            data=json.dumps(data).encode("utf-8"),
            headers=headers,
            method="POST"
        )

        with urllib.request.urlopen(req, timeout=8) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            reply = clean_chat_reply(res_data['choices'][0]['message']['content'])
            return {"reply": reply, "source": f"Groq LLM + {source_label}"}

    except Exception:
        raise HTTPException(status_code=502, detail="AI service unavailable.") from None
