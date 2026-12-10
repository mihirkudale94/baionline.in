import React, { useState, useRef, useEffect } from "react";
import { HiSparkles, HiArrowUp, HiXMark, HiOutlinePencilSquare, HiOutlineClipboard, HiCheck, HiArrowPath } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import "./AIChatbot.css";

// Retrieve API base dynamically
const isLocalFrontend = typeof window !== "undefined"
  && ["localhost", "127.0.0.1"].includes(window.location.hostname)
  && window.location.port === "5173";

const API_BASE = (import.meta.env && import.meta.env.VITE_API_BASE_URL)
  || (isLocalFrontend ? `http://${window.location.hostname}:8000/api` : "/api");

const INITIAL_MESSAGE = {
  sender: "bot",
  text: "Namaste! I can help you explore BAI Pune Centre's history, leadership, membership, and industry resources.",
};

const DEFAULT_SUGGESTIONS = [
  "How do I become a member?",
  "Tell me about the WBSC Awards",
  "What events does BAI Pune Centre organize?",
  "How can I rent machinery on Wheeling & Dealing?",
];

const getFallbackReply = (query) => {
  const q = query.toLowerCase();
  if (q.includes("founded") || q.includes("history") || q.includes("1941") || q.includes("start") || q.includes("jackson")) {
    return "🏗️ BAI Pune Centre History & Foundation\n\nBuilders Association of India was founded in 1941 in Pune, under the guidance of Brig. C.V.S. Jackson of the Military Engineering Services (MES). It started with 250 members across 3 regional centres. This is BAI Pune Centre — the Mother Centre, based right where the historical 'Jackson Hut' office stands in Pune.";
  }
  if (q.includes("chairman") || q.includes("president") || q.includes("gujar") || q.includes("ajay") || q.includes("leader") || q.includes("vice chairman") || q.includes("secretary") || q.includes("treasurer") || q.includes("governing")) {
    return "👤 BAI Pune Centre Governing Council 2026-27\n\n- **Chairman**: Shri Ajay Gujar\n- **Vice Chairman**: Shri Rajaram Hajare\n- **Secretary**: Shri Mahesh Rathi\n- **Jt. Secretary**: Shri Sanjay Apte\n- **Treasurer**: Shri Sushil Agarwal";
  }
  if (q.includes("wbsc") || q.includes("well built structure") || q.includes("award") || q.includes("competition") || q.includes("shirke")) {
    return "🏆 WBSC Awards — Well Built Structure Competition\n\nNow in its 30th edition, WBSC is BAI Pune Centre's flagship recognition programme celebrating construction excellence across categories like Residential, Commercial, Infrastructure and more. Visit the WBSC Awards page for entry details.";
  }
  if (q.includes("event") || q.includes("seminar") || q.includes("convention") || q.includes("workshop") || q.includes("site visit")) {
    return "📅 Events at BAI Pune Centre\n\nBAI Pune Centre regularly hosts technical seminars, workshops, industrial and technical site visits, networking meets and its annual convention. Check the Events page for upcoming dates and the event calendar.";
  }
  if (q.includes("member") || q.includes("join") || q.includes("register")) {
    return "✍️ Membership at BAI Pune Centre\n\nBAI Pune Centre welcomes builders, contractors, developers and allied professionals as members, as part of BAI's nationwide network. Categories include Life, Corporate, Associate and Student Member. You can start an application from the Membership page.";
  }
  if (q.includes("machinery") || q.includes("rent") || q.includes("jcb") || q.includes("equipment") || q.includes("wheeling")) {
    return "🚜 Machinery Exchange (Wheeling & Dealing)\n\nThrough our Wheeling & Dealing portal, BAI Pune Centre members can rent, hire, or list heavy machinery like JCB loaders, concrete pumps, road rollers, and excavators.";
  }
  if (q.includes("rera") || q.includes("maharera")) {
    return "🏢 RERA Services\n\nBAI Pune Centre runs a RERA desk for members: MahaRERA project registration, agent registration, quarterly compliance, Form 1/2/3 certification, extensions and complaint guidance. See the BAI Services page for details.";
  }
  if (q.includes("publication") || q.includes("journal") || q.includes("icj") || q.includes("magazine")) {
    return "📖 Indian Construction Journal (ICJ)\n\nBAI publishes the official monthly journal 'Indian Construction' featuring cost indices, steel prices, cement price trends, and legal circular updates. For copies or a subscription, contact the Centre office.";
  }
  if (q.includes("contact") || q.includes("address") || q.includes("office") || q.includes("location")) {
    return "📍 BAI Pune Centre Office\n\n**Address**: BAI’s Padma Shri B. G. Shirke Activity Centre, Office Nos. 23, 24 & 25, “Sangam,” Phase II, Near Sangam Bridge, Pune – 411001.\n\n**Phone**: (020) 2605 9255 / (020) 2605 7441\n\n**Email**: baipune1@gmail.com";
  }
  return "👋 Welcome to the BAI Pune Centre Assistant!\n\nI can assist you with:\n- **History**: BAI Pune Centre's 1941 founding by Brig. C.V.S. Jackson\n- **Leadership**: Chairman Shri Ajay Gujar & the Governing Council\n- **Machinery exchange**: Rent machinery on Wheeling & Dealing\n- **RERA Services**: MahaRERA registration & compliance support\n\nHow can I help you build today?";
};

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const messagesEndRef = useRef(null);
  const copyTimeoutRef = useRef(null);

  // Auto-scroll the chat pane only (never the page, and only while open)
  const scrollToBottom = () => {
    const pane = messagesEndRef.current?.parentElement;
    if (pane) pane.scrollTop = pane.scrollHeight;
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleClearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  // Throws when there is no AI answer, so the caller falls back to getFallbackReply.
  const fetchAiReply = async (msgText) => {
    const response = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msgText }),
    });
    if (!response.ok) throw new Error("Status " + response.status);
    return (await response.json()).reply;
  };

  const handleSendMessage = async (textToSend) => {
    const msgText = textToSend || input.trim();
    if (!msgText) return;

    setMessages((prev) => [...prev, { sender: "user", text: msgText }]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    let reply;
    try {
      reply = await fetchAiReply(msgText);
    } catch (err) {
      console.warn("AI chat unavailable, using local response:", err);
      reply = getFallbackReply(msgText);
    }
    setMessages((prev) => [...prev, { sender: "bot", text: reply, suggestions: DEFAULT_SUGGESTIONS }]);
    setIsTyping(false);
  };

  const handleRegenerate = (idx) => {
    const precedingUserMsg = messages[idx - 1];
    if (!precedingUserMsg || precedingUserMsg.sender !== "user") return;
    // Slice off the preceding user message too - handleSendMessage re-appends it,
    // so keeping it here would duplicate it.
    setMessages((prev) => prev.slice(0, idx - 1));
    handleSendMessage(precedingUserMsg.text);
  };

  const handleCopy = (idx, text) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedIdx(idx);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopiedIdx(null), 1500);
    });
  };

  const handleKeyDown = (e) => {
    // Shift+Enter adds a line; Enter during IME composition only confirms the word.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!isTyping) handleSendMessage();
    }
  };

  const isWelcome = messages.length === 1;
  const lastMessage = messages[messages.length - 1];
  const asked = new Set(messages.filter((m) => m.sender === "user").map((m) => m.text));
  const followUps = !isWelcome && !isTyping && lastMessage?.sender === "bot"
    ? (lastMessage.suggestions || []).filter((sug) => !asked.has(sug)).slice(0, 3)
    : [];

  const renderSuggestion = (sug) => (
    <button key={sug} className="suggestion-pill" onClick={() => handleSendMessage(sug)}>
      {sug}
    </button>
  );

  return (
    <div className="ai-chatbot-wrapper">
      {/* Floating Action Button */}
      <motion.button
        className={`chatbot-float-btn ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        title={isOpen ? "Close BAI Assistant" : "Open BAI Assistant"}
        aria-label={isOpen ? "Close BAI Assistant" : "Open BAI Assistant"}
        aria-expanded={isOpen}
      >
        <HiSparkles />
        <span>Ask BAI</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            role="dialog"
            aria-label="BAI AI Assistant"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="bot-info">
                <div className="bot-avatar-badge">
                  <HiSparkles />
                </div>
                <div>
                  <h4>BAI Assistant</h4>
                  <span className="bot-subtitle">Pune Centre</span>
                </div>
              </div>
              <div className="header-actions">
                {!isWelcome && (
                  <button
                    className="header-btn"
                    onClick={handleClearChat}
                    title="New chat"
                    aria-label="New chat"
                  >
                    <HiOutlinePencilSquare />
                  </button>
                )}
                <button
                  className="header-btn"
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  aria-label="Close assistant"
                >
                  <HiXMark />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="chatbot-messages">
              {isWelcome && (
                <div className="chat-welcome">
                  <h3>
                    <span>Namaste!</span>
                    <br />
                    How can I help?
                  </h3>
                  <p>Ask about BAI Pune Centre: history, leadership, membership and events.</p>
                  <div className="suggestions-grid">
                    {DEFAULT_SUGGESTIONS.map(renderSuggestion)}
                  </div>
                </div>
              )}

              {!isWelcome && messages.slice(1).map((msg, i) => {
                const idx = i + 1;
                return (
                  <div key={idx} className={`chat-bubble-row ${msg.sender}`}>
                    <div className="chat-bubble">
                      {msg.sender === "bot" ? (
                        <div className="markdown-content">
                          <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>
                      ) : (
                        <p style={{ whiteSpace: "pre-line" }}>{msg.text}</p>
                      )}
                    </div>
                    {msg.sender === "bot" && (
                      <div className="message-actions">
                        <button
                          className="message-action-btn"
                          onClick={() => handleCopy(idx, msg.text)}
                          title="Copy response"
                          aria-label="Copy response"
                        >
                          {copiedIdx === idx ? <HiCheck /> : <HiOutlineClipboard />}
                        </button>
                        <button
                          className="message-action-btn"
                          onClick={() => handleRegenerate(idx)}
                          title="Regenerate response"
                          aria-label="Regenerate response"
                          disabled={isTyping}
                        >
                          <HiArrowPath />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="thinking" role="status">Thinking…</div>
              )}

              {followUps.length > 0 && (
                <div className="suggestions-grid followups">
                  {followUps.map(renderSuggestion)}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <div className="chatbot-footer">
              <div className="chatbot-composer">
                <textarea
                  rows={1}
                  maxLength={1000}
                  aria-label="Message BAI AI Assistant"
                  placeholder="Ask anything about BAI…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <button
                  className="chat-send-btn"
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                >
                  <HiArrowUp />
                </button>
              </div>
              <span className="chatbot-disclaimer">AI responses may need verification.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatbot;
