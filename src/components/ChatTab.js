import React, { useState, useEffect, useRef } from "react";
import { sendToAI } from "../data/api";
import "../styles/ChatTab.css";

// ── Quick suggestion chips shown below the chat window ──
const QUICK_CHIPS = [
  "Admission process",
  "B.Tech branches",
  "Fee structure",
  "Placement stats",
  "Hostel details",
  "Contact & Address",
  "Scholarships",
  "Student clubs",
];

// ── First message shown when app loads ──
const WELCOME = {
  role: "assistant",
  content:
    "Namaste! 🙏 Welcome to VNRVJIET's Digital Help Desk!\n\n" +
    "I'm your AI assistant powered by real data from vnrvjiet.ac.in.\n\n" +
    "You can ask me anything about:\n" +
    "• Admissions & Eligibility\n" +
    "• Courses & Departments\n" +
    "• Fee Structure & Scholarships\n" +
    "• Placements & Top Recruiters\n" +
    "• Hostel, Transport & Facilities\n" +
    "• Student Clubs & Campus Life\n\n" +
    "How can I help you today?",
};

function ChatTab({ pendingMessage, clearPending }) {
  const [messages,  setMessages]  = useState([WELCOME]);
  const [input,     setInput]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState(null);
  const chatEndRef  = useRef(null);
  const inputRef    = useRef(null);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Auto-send when a FAQ card is clicked
  useEffect(() => {
    if (pendingMessage) {
      handleSend(pendingMessage);
      clearPending();
    }
    
  }, [pendingMessage]);

  async function handleSend(textOverride) {
    const text = (textOverride || input).trim();
    if (!text || loading) return;

    setInput("");
    setError(null);

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const reply = await sendToAI(
        newMessages.map((m) => ({ role: m.role, content: m.content }))
      );
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(err.message || "Connection error.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "⚠️ I couldn't connect right now. Please try again in a moment.\n\n" +
            "Or reach the college directly:\n" +
            "📞 040-23044364\n" +
            "✉️ postbox@vnrvjiet.ac.in",
        },
      ]);
    }

    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function clearChat() {
    setMessages([WELCOME]);
    setError(null);
    setInput("");
  }

  return (
    <div className="chat-tab">

      {/* ── Chat Window ── */}
      <div className="chat-window" role="log" aria-live="polite">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`msg-row ${msg.role === "user" ? "user-row" : "bot-row"}`}
          >
            {msg.role === "assistant" && (
              <div className="bot-avatar" aria-hidden="true">V</div>
            )}
            <div className={`bubble ${msg.role === "user" ? "user-bubble" : "bot-bubble"}`}>
              {/* Render newlines properly */}
              {msg.content.split("\n").map((line, idx, arr) => (
                <span key={idx}>
                  {line}
                  {idx < arr.length - 1 && <br />}
                </span>
              ))}
            </div>
            {msg.role === "user" && (
              <div className="user-avatar" aria-hidden="true">👤</div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="msg-row bot-row">
            <div className="bot-avatar" aria-hidden="true">V</div>
            <div className="bubble bot-bubble typing">
              <span className="dot" /><span className="dot" /><span className="dot" />
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Error bar */}
      {error && (
        <div className="error-bar" role="alert">
          ⚠️ {error}
        </div>
      )}

      {/* ── Quick Chips ── */}
      <div className="chips-row" aria-label="Quick suggestions">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            className="chip"
            onClick={() => handleSend(chip)}
            disabled={loading}
            aria-label={`Ask: ${chip}`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* ── Input Area ── */}
      <div className="input-box">
        <textarea
          ref={inputRef}
          className="chat-textarea"
          rows={2}
          placeholder="Type your question here… e.g. What is the fee for B.Tech CSE?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          aria-label="Your question"
        />
        <div className="input-actions">
          <button
            className="btn-clear"
            onClick={clearChat}
            title="Clear chat history"
            disabled={loading}
          >
            🗑️ Clear
          </button>
          <button
            className={`btn-send ${input.trim() && !loading ? "ready" : ""}`}
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            aria-label="Send message"
          >
            {loading ? "Thinking…" : "Send ➤"}
          </button>
        </div>
      </div>

      <p className="input-hint">
        Press <kbd>Enter</kbd> to send &nbsp;·&nbsp; <kbd>Shift+Enter</kbd> for new line
      </p>
    </div>
  );
}

export default ChatTab;
