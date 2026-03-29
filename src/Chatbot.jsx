import { useState, useRef, useEffect } from 'react';
import { askGemini } from './geminiService';
import { askOpenAI } from './openaiService';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi! I\'m your Eco-Assistant. Ask me anything about Philippine environmental laws, waste management, biodiversity, or any topic from this blog!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    "What is RA 9003?",
    "How does EPR Act work?",
    "What is biodiversity loss?",
    "How can I reduce waste?"
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    // Try OpenAI first, then Gemini, then static fallback
    let response = await askOpenAI(currentInput);
    if (!response) {
      response = await askGemini(currentInput);
    }
    
    const botMessage = {
      type: 'bot',
      text: response.text,
      sources: response.sources,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button 
        className={`chat-float-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Eco-Assistant"
      >
        {isOpen ? (
          <i className="fas fa-times"></i>
        ) : (
          <i className="fas fa-comments"></i>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-content">
              <i className="fas fa-leaf"></i>
              <div>
                <h3>Eco-Assistant</h3>
                <span>Philippine Environmental Guide</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chat-close">
              <i className="fas fa-minus"></i>
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.type}`}>
                <div className="message-content">
                  <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="message-sources">
                      <i className="fas fa-book"></i>
                      <span>Related topics: {msg.sources.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-message bot">
                <div className="message-content typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="quick-questions">
              <p>Quick questions:</p>
              <div className="quick-btns">
                {quickQuestions.map((q, i) => (
                  <button key={i} onClick={() => handleQuickQuestion(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Ask about environmental laws, waste, biodiversity..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isTyping && handleSend()}
            />
            <button onClick={handleSend} disabled={!input.trim() || isTyping}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
