"use client";
import { useRef, useEffect, useState } from "react";
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import styles from './chat.module.css';

export default function ChatPage() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
    messages: [
      {
        id: 'welcome',
        role: 'assistant',
        parts: [
          {
            type: 'text',
            text: "Hi there! 👋 Welcome to Luxe Beauty Salon & Spa! I'm Sofia, your personal beauty concierge. \n\nI'm here to help you with:\n✨ Booking appointments\n💇‍♀️ Service recommendations\n📅 Checking availability\n💰 Pricing information\n❓ Any questions about our salon\n\nWhat can I help you with today? Are you looking to book a service or do you have questions about what we offer?"
          }
        ]
      }
    ]
  });
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isLoading = status === 'streaming' || status === 'submitted';

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  return (
    <div className={styles.container}>
      <div className={styles.chatbox}>
        <div className={styles.messages}>
          <div className={styles.messagesInner}>
            {messages.map((message) => (
              <div key={message.id} className={`${styles.message} ${(message.role as string) === 'user' ? styles.userMessage : styles.botMessage}`}>
                <div className={styles.messageContent}>
                  <pre>
                    {message.parts.map((part, index) =>
                      part.type === 'text' ? <span key={index}>{part.text}</span> : null
                    )}
                  </pre>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className={`${styles.message} ${styles.botMessage}`}>
                <div className={`${styles.messageContent} ${styles.typingIndicator}`}>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput('');
          }
        }} className={styles.inputForm}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className={styles.input}
          />
          <button type="submit" className={styles.sendButton}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}