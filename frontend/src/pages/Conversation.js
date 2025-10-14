import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Conversation.css";

const Conversation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [title, setTitle] = useState("");
  const [accuracy, setAccuracy] = useState("");
  const [createdAt, setCreatedAt] = useState("");

  useEffect(() => {
    if (location.state) {
      setMessages(location.state.messages || []);
      setTitle(location.state.title || "Untitled Conversation");
      setAccuracy(location.state.accuracy || "N/A");
      setCreatedAt(location.state.createdAt || "");
    }
  }, [location.state]);

  return (
    <div className="conversation-wrapper">
      {/* Header */}
      <header className="conversation-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ⬅ Back
        </button>
        <div className="conversation-header-info">
          <h2>{title}</h2>
          <p className="conversation-meta">
            Accuracy: <strong>{accuracy}%</strong> | Date: {createdAt}
          </p>
        </div>
      </header>

      {/* Messages */}
      <main className="conversation-main">
        {messages.length === 0 ? (
          <p className="no-messages">No messages found for this conversation.</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.role === "user" ? "user-message" : "ai-message"
              }`}
            >
              <div className="message-content">{msg.text}</div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default Conversation;
