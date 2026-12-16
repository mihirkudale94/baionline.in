import React, { useState, useRef, useEffect } from "react";
import { HiSparkles, HiArrowUp, HiXMark, HiOutlinePencilSquare, HiOutlineClipboard, HiCheck, HiArrowPath } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import contactData from "../../../backend/data/site-content/contact-data.json";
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

// Shown when there is no AI answer. No canned facts here: they drift from the site.
const { office } = contactData;
const OFFICE_HELP = `Please call the Pune Centre office on ${office.tel.join(" or ")}, or email ${office.email}.`;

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

  // Throws when there is no AI answer, so the caller can point to the office.
  const fetchAiReply = async (msgText) => {
    const response = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: msgText,
        history: messages.filter((m) => m.sender === "user").map((m) => m.text).slice(-3),
      }),
      signal: AbortSignal.timeout?.(20000),
    });
    if (!response.ok) throw new Error("Status " + response.status);
    return (await response.json()).reply;
  };

  const handleSendMessage = async (textToSend) => {
    const msgText = textToSend || input.trim();
    if (!msgText) return;

    setMessages((prev) => [...prev, { sender: "user", text: msgText }]);
    if (!textToSend) {
      setInput("");
      // Reset textarea height after clearing
      const ta = document.querySelector(".chatbot-composer textarea");
      if (ta) { ta.style.height = "auto"; }
    }
    setIsTyping(true);

    let reply;
    try {
      reply = await fetchAiReply(msgText);
    } catch (err) {
      console.warn("AI chat unavailable:", err);
      reply = `Sorry, I can't answer right now. ${OFFICE_HELP}`;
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

  // Auto-resize textarea for browsers that don't support field-sizing: content
  const handleInput = (e) => {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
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
                  onInput={handleInput}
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
