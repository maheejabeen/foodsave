import React, { useState } from 'react';
import AIChatWindow from './AIChatWindow';

const AIChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 text-white rounded-3xl shadow-glow-primary hover:shadow-2xl transition-all duration-300 flex items-center justify-center hover:scale-105 group active:scale-95"
          aria-label="Toggle FoodSaver AI Assistant"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform">🤖</span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
        </button>
      </div>

      {isOpen && <AIChatWindow onClose={() => setIsOpen(false)} />}
    </>
  );
};

export default AIChatButton;
