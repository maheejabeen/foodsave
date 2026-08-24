import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from './aiResponses';
import { Icons } from '../components/Icons';

const AIChatWindow = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      text: "Hi! I'm your **FoodSaver AI Copilot** 🤖. Ask me about food donation logistics, claiming surplus, carbon offsets, or recipes for leftover ingredients!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { type: 'user', text: query }]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(query);
      setMessages((prev) => [...prev, { type: 'ai', text: response }]);
      setIsTyping(false);
    }, 450);
  };

  const quickQuestions = [
    'How do I donate food?',
    'Surplus recipe ideas',
    'How is CO2 calculated?',
    'Food safety guidelines',
  ];

  return (
    <div className="fixed bottom-24 right-5 sm:right-8 w-96 max-w-[calc(100vw-2.5rem)] h-[540px] bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col z-50 animate-scale-in overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white px-5 py-4 flex items-center justify-between shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-xl shadow-soft">
            🤖
          </div>
          <div>
            <h3 className="font-extrabold text-sm tracking-tight leading-tight">FoodSaver AI Copilot</h3>
            <span className="text-[10px] text-emerald-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              Online & Ready to Assist
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          aria-label="Close assistant"
        >
          <Icons.Close className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div
              className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                msg.type === 'user'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-none shadow-soft font-medium'
                  : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/80'
              }`}
            >
              <div className="whitespace-pre-line">{msg.text}</div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-slate-100 p-3 rounded-2xl rounded-bl-none text-xs text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts & Input Area */}
      <div className="p-3.5 border-t border-slate-100 bg-slate-50/70 space-y-2.5">
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 transition-colors whitespace-nowrap shadow-soft flex-shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about donations, recipes, carbon..."
            className="flex-1 px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs focus-ring shadow-soft"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white transition-colors shadow-soft"
          >
            <Icons.ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChatWindow;
