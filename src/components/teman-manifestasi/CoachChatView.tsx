'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { chatSuggestions } from '@/lib/constants';
import { Send, Loader2 } from 'lucide-react';

export default function CoachChatView() {
  const { chatMessages, addChatMessage, settings } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user' as const,
      text: messageText.trim(),
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    addChatMessage(userMsg);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText.trim() }),
      });
      const data = await res.json();

      const coachMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'coach' as const,
        text: data.reply || 'Maaf, aku sedang tidak bisa merespons. Coba lagi nanti ya! ✨',
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      addChatMessage(coachMsg);
    } catch {
      const coachMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'coach' as const,
        text: 'Wah, sepertinya koneksi sedang terganggu. Tapi ingat, semesta selalu mendukungmu! Coba lagi ya ✨',
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      addChatMessage(coachMsg);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)]">
      {/* Chat History */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pb-4">
        {chatMessages.length === 0 && (
          <div className="chat-bubble-animate flex gap-3 max-w-[80%]">
            <div
              className="rounded-2xl rounded-tl-sm p-4"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent)' }}>
                Teman Manifestasi ✨
              </div>
              <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                Halo! Aku di sini sebagai teman yang ngerti spiritual dan psikologi kamu. Ada keraguan atau goal
                besar yang ingin kamu obrolin bersamaku hari ini? 😊
              </p>
              <span className="text-[10px] mt-1 block" style={{ color: 'var(--text-muted)' }}>
                {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        )}

        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble-animate flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 ${
                msg.sender === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'
              }`}
              style={{
                background: msg.sender === 'user' ? 'var(--accent)' : 'var(--bg-surface)',
                border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
              }}
            >
              {msg.sender === 'coach' && (
                <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent)' }}>
                  Teman Manifestasi ✨
                </div>
              )}
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <span
                className="text-[10px] mt-1 block"
                style={{
                  color: msg.sender === 'user' ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)',
                }}
              >
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div
              className="rounded-2xl rounded-tl-sm p-4"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div className="flex items-center gap-1.5">
                <span className="typing-dot w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                <span className="typing-dot w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                <span className="typing-dot w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 py-3 overflow-x-auto">
        {chatSuggestions.map((suggestion, i) => (
          <button
            key={i}
            onClick={() => sendMessage(suggestion.replace(/^[^\s]+\s/, ''))}
            className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Bicarakan keraguanmu atau ceritakan hari indahmu..."
          className="flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            background: 'rgba(255,255,255,0.05)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
          }}
          disabled={isTyping}
        />
        <button
          type="submit"
          className="btn-gold px-4 py-3"
          disabled={isTyping || !input.trim()}
        >
          {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
}
