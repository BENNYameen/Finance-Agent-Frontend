// src/Chat.js
import React, { useState } from "react";
import { sendMessage } from "./api";

const Chat = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const response = await sendMessage(input);
    const aiMessage = { sender: "ai", text: response };
    setMessages((prev) => [...prev, aiMessage]);

    setInput("");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h2>💬 Finance AI Chat</h2>
      <div style={{ border: "1px solid #ccc", padding: "1rem", height: "400px", overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: "1rem 0", textAlign: msg.sender === "user" ? "right" : "left" }}>
            <strong>{msg.sender === "user" ? "You" : "AI"}:</strong>
            <div>{msg.text}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "1rem", display: "flex" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
          placeholder="Ask about stocks, investing..."
        />
        <button onClick={handleSend} style={{ marginLeft: "0.5rem", padding: "0.5rem 1rem" }}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
