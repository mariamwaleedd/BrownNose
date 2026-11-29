import { useEffect, useRef, useState } from 'react';
import './ChatWidget.css';

const QUICK_QUESTIONS = [
  { label: '☕ Menu & Drinks', key: 'menu' },
  { label: '📍 Locations', key: 'locations' },
  { label: '⏰ Opening Hours', key: 'hours' },
  { label: '📦 Wholesale', key: 'wholesale' },
  { label: '🛒 Order Help', key: 'order' },
];

const AUTO_REPLIES = {
  menu: "We've got specialty filter brews, espresso-based drinks, hot chocolates (our winter signatures are *amazing*), and freshly baked goods. Check out our full menu in-store or browse the Winter Signatures section! ☕",
  locations: "Find us at our roastery in Giza! We're expanding soon — stay tuned on our Instagram @brownnosecoffee for new location drops. 📍",
  hours: "We're open daily from 8 AM – 10 PM. Weekend vibes start early with our specialty brunch menu! ⏰",
  wholesale: "We'd love to supply your café, restaurant, or office! Click 'Get In Touch' in our Wholesale section, or drop us a message here and we'll connect you with our team. 📦",
  order: "You can add items to your cart right here on our site! Browse our coffee bags, merch, hot chocolates, or set up a subscription so you never run out. Need help with a specific order? Let us know! 🛒",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hey there! 👋 I'm the Brown Nose assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const addBotReply = (text) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { from: 'bot', text }]);
    }, 800 + Math.random() * 400);
  };

  const handleQuick = (key) => {
    const q = QUICK_QUESTIONS.find((qq) => qq.key === key);
    if (!q) return;
    setMessages((prev) => [...prev, { from: 'user', text: q.label }]);
    addBotReply(AUTO_REPLIES[key]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setInput('');

    const lower = trimmed.toLowerCase();
    const matched = Object.entries(AUTO_REPLIES).find(([, ], idx) => {
      const keywords = {
        menu: ['menu', 'drink', 'coffee', 'espresso', 'latte', 'chocolate', 'food', 'bake'],
        locations: ['location', 'where', 'address', 'find', 'branch', 'store'],
        hours: ['hour', 'open', 'close', 'time', 'when'],
        wholesale: ['wholesale', 'bulk', 'supply', 'partner', 'office', 'café', 'cafe', 'restaurant'],
        order: ['order', 'cart', 'delivery', 'ship', 'buy', 'purchase', 'subscription'],
      };
      const keys = Object.keys(keywords);
      const matchKey = keys.find((k) =>
        keywords[k].some((kw) => lower.includes(kw))
      );
      return matchKey;
    });

    if (matched) {
      const keywords = {
        menu: ['menu', 'drink', 'coffee', 'espresso', 'latte', 'chocolate', 'food', 'bake'],
        locations: ['location', 'where', 'address', 'find', 'branch', 'store'],
        hours: ['hour', 'open', 'close', 'time', 'when'],
        wholesale: ['wholesale', 'bulk', 'supply', 'partner', 'office', 'café', 'cafe', 'restaurant'],
        order: ['order', 'cart', 'delivery', 'ship', 'buy', 'purchase', 'subscription'],
      };
      const matchKey = Object.keys(keywords).find((k) =>
        keywords[k].some((kw) => lower.includes(kw))
      );
      if (matchKey) {
        addBotReply(AUTO_REPLIES[matchKey]);
        return;
      }
    }

    addBotReply(
      "Thanks for reaching out! For specific inquiries, feel free to contact us through our Wholesale section or DM us on Instagram @brownnosecoffee. We're always happy to help! 😊"
    );
  };

  return (
    <>
      <button
        type="button"
        className={`bn-chat-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close chat' : 'Open chat assistant'}
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {open && (
        <div className="bn-chat-panel" role="dialog" aria-label="Chat assistant">
          <div className="bn-chat-panel__head">
            <div className="bn-chat-panel__head-info">
              <span className="bn-chat-panel__avatar">☕</span>
              <div>
                <strong>Brown Nose Assistant</strong>
                <span className="bn-chat-panel__status">Online</span>
              </div>
            </div>
          </div>

          <div className="bn-chat-panel__messages" ref={listRef}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`bn-chat-bubble bn-chat-bubble--${msg.from}`}
              >
                {msg.text}
              </div>
            ))}
            {typing && (
              <div className="bn-chat-bubble bn-chat-bubble--bot bn-chat-typing">
                <span /><span /><span />
              </div>
            )}
          </div>

          <div className="bn-chat-panel__quick">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q.key}
                type="button"
                className="bn-chat-quick-btn"
                onClick={() => handleQuick(q.key)}
              >
                {q.label}
              </button>
            ))}
          </div>

          <form className="bn-chat-panel__input" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bn-chat-input"
            />
            <button type="submit" className="bn-chat-send" aria-label="Send message">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
