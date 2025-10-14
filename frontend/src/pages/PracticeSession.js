


import React, { useState, useEffect, useRef } from "react";
import "../styles/PracticeSession.css";
import { useLocation, useNavigate } from "react-router-dom";



const PracticeSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { from, to } = location.state || {}; // from = user's known language, to = language to learn

  const [messages, setMessages] = useState([
    { sender: "assistant", text: `Hello 👋! I’m your assistant.` },
  ]);
  const [userInput, setUserInput] = useState("");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const recognitionRef = useRef(null);
  const lastMessageRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (lastMessageRef.current)
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech Recognition API not supported in this browser");
      return;
    }

    
    const recognition = new SpeechRecognition();
    recognition.lang = from?.stt || "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleSend(transcript);
      setUserInput(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
  }, [from]);

  // Text-to-speech
  const speakMessage = (text, lang = "en-US") => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  const calculateAccuracy = () => {
  if (messages.length === 0) return 0;
  const feedbackCount = messages.filter(msg => msg.sender === "feedback").length;
  const totalCount = messages.length;
  return Math.round(((totalCount - feedbackCount) / totalCount) * 100);
};


  // Handle sending messages
  const handleSend = async (msg) => {
    if (!msg.trim()) return;

    const userMsg = { sender: "user", text: msg };
    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setThinking(true);

    try {
      // AI response
      const chatRes = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, toLang: to?.name || "English" }),
      });
      const chatData = await chatRes.json();
      const aiMsg = { sender: "assistant", text: chatData.reply };
      setMessages((prev) => [...prev, aiMsg]);
      speakMessage(chatData.reply, to?.tts);

      // Feedback response
      const feedbackRes = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userSentence: msg,
          fromLang: from?.name || "English",
        }),
      });
      const feedbackData = await feedbackRes.json();
      const feedbackMsg = {
        sender: "feedback",
        text: `📝 Feedback (${from?.name || "English"}): ${feedbackData.feedback}`,
      };
      setMessages((prev) => [...prev, feedbackMsg]);
      speakMessage(feedbackData.feedback, from?.tts);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "assistant", text: "⚠️ Error contacting AI/Feedback server." },
      ]);
    } finally {
      setThinking(false);
    }
  };

  const handleMic = () => {
    if (!recognitionRef.current) return;
    try {
      listening ? recognitionRef.current.stop() : recognitionRef.current.start();
    } catch (err) {
      console.error(err);
    }
  };

  // 🚪 Navigate to Feedback Page
  const handleEndSession = () => {
    navigate("/feedback", { state: { messages } });
  };

  return (
    <div className="practice-container">
      <div className="logo-container">
        <img
          src="images/TalkTide logo.png"
          alt="TalkTide Logo"
          className="logo-img"
        />
        <span className="title">TalkTide</span>
      </div>

      <div className="chat-box">
        <div className="messages-container">
          {messages.map((msg, i) => {
            const isLast = i === messages.length - 1;
            return (
              <div
                key={i}
                ref={isLast ? lastMessageRef : null}
                className={`message ${
                  msg.sender === "user"
                    ? "user"
                    : msg.sender === "assistant"
                    ? "assistant"
                    : "feedback"
                }`}
              >
                {msg.text}
                {msg.sender !== "user" && !msg.text.startsWith("⚠️") && (
                  <button
                    className="speaker-btn"
                    onClick={() => speakMessage(msg.text)}
                  >
                    🔊
                  </button>
                )}
              </div>
            );
          })}

          {thinking && (
            <div className="message assistant thinking">
              Thinking<span className="dots">...</span>
            </div>
          )}
        </div>

        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            className="chat-input"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Type or speak something..."
            onKeyDown={(e) => e.key === "Enter" && handleSend(userInput)}
          />
          <button className="send-btn" onClick={() => handleSend(userInput)}>
            Send
          </button>
          <button
            className={`mic-btn ${listening ? "listening" : ""}`}
            onClick={handleMic}
          >
            {listening ? "🛑 Stop" : "🎤 Speak"}
          </button>
        </div>

        {/* 🚪 End Session Button */}
        
      </div>
     <button
  className="end-btn"
  onClick={() => {
    const accuracy = calculateAccuracy();
    const feedbackMsgs = messages.filter(msg => msg.sender === "feedback");
    navigate("/feedback", { state: { messages: feedbackMsgs, accuracy } });
  }}
>
  🏁 End Session
</button>
    </div>
  );
};

export default PracticeSession;

