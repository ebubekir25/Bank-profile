import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, BookOpen } from 'lucide-react';
import { useBook } from '../context/BookContext';

const Chatbot = ({ isOpen, toggleSidebar }) => {
  const { currentPageData } = useBook();
  const [messages, setMessages] = useState([
    { id: 1, text: "Merhaba! Ben AI asistanınızım. Okuduğunuz sayfa veya kitap hakkında bana soru sorabilirsiniz.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI Response
    setTimeout(() => {
        let responseText = "Bunu tam anlayamadım, ama şu anki sayfada " + currentPageData.title + " konusunu işliyoruz.";

        // Simple context-aware logic
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('özet') || lowerInput.includes('nedir')) {
            responseText = `Şu an "${currentPageData.title}" sayfasındasınız. Bu bölümde temel olarak şunlardan bahsediliyor: ${currentPageData.content.replace(/<[^>]*>?/gm, '').substring(0, 100)}...`;
        } else if (lowerInput.includes('sınav') || lowerInput.includes('soru')) {
            responseText = "Belirli aralıklarla karşınıza sorular çıkacak. Bunları doğru yanıtlayarak rozetler kazanabilirsiniz.";
        }

        setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <div style={{padding: '15px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
            <Bot size={24} color="#2563eb" />
            <h3 style={{margin: 0}}>AI Asistan</h3>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.sender}`}>
             {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <input
            type="text"
            placeholder="Bir soru sorun..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} style={{padding: '8px 12px'}}>
            <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
