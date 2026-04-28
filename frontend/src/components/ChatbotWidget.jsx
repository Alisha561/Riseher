import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm your RiseHer assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add user message
    setMessages([...messages, { text: input, isBot: false }]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "Thanks for reaching out! A mentor or support agent will be with you shortly. If this is an emergency, please use the SOS button.", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <>
      <button 
        onClick={toggleChat}
        className="fixed bottom-6 right-24 z-40 bg-primary hover:bg-secondary text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-pastel overflow-hidden z-40 animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-primary text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold">RiseHer Assistant</h3>
              <p className="text-xs opacity-80">Online | Ready to help</p>
            </div>
            <button onClick={toggleChat} className="text-white hover:text-gray-200"><X size={20}/></button>
          </div>
          
          <div className="h-80 p-4 overflow-y-auto bg-accent flex flex-col gap-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[80%] p-3 rounded-2xl ${msg.isBot ? 'bg-white text-gray-800 self-start rounded-tl-none border border-pastel' : 'bg-primary text-white self-end rounded-tr-none'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white border-t border-pastel flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..." 
              className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary"
            />
            <button type="submit" className="bg-primary text-white p-2 rounded-full hover:bg-secondary transition-colors">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
