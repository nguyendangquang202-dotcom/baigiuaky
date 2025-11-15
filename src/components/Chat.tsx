import React, { useState, useEffect, useRef } from "react";
import styles from "../styles/Chat.module.css";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");

    // Giả lập phản hồi tự động
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: "Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.chatContainer}>
      {/* Chat Button */}
      {!isOpen && (
        <button className={styles.chatButton} onClick={toggleChat}>
          💬 Chat với chúng tôi
        </button>
      )}

      {/* Chat Box */}
      {isOpen && (
        <div className={styles.chatBox}>
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <div className={styles.avatar}>💬</div>
              <div className={styles.headerText}>
                <h3>Hỗ trợ khách hàng</h3>
                <span className={styles.status}>🟢 Đang trực tuyến</span>
              </div>
            </div>
            <button className={styles.closeButton} onClick={toggleChat}>
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className={styles.messagesContainer}>
            {messages.length === 0 ? (
              <div className={styles.welcomeMessage}>
                <div className={styles.botAvatar}>🤖</div>
                <div className={styles.welcomeText}>
                  <p>Xin chào! Tôi có thể giúp gì cho bạn?</p>
                  <span className={styles.timestamp}>
                    {new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`${styles.message} ${
                    msg.sender === "user"
                      ? styles.userMessage
                      : styles.botMessage
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className={styles.botAvatar}>🤖</div>
                  )}
                  <div className={styles.messageContent}>
                    <p>{msg.text}</p>
                    <span className={styles.timestamp}>{msg.timestamp}</span>
                  </div>
                  {msg.sender === "user" && (
                    <div className={styles.userAvatar}>👤</div>
                  )}
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className={styles.inputContainer}>
            <div className={styles.inputWrapper}>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Nhập tin nhắn của bạn..."
                className={styles.input}
              />
              <button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className={styles.sendButton}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
