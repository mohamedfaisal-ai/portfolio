import React, { useState, useRef, useEffect } from 'react';
import { getGroqResponse } from "../services/geminiService";
import MarkdownResponse from "./MarkdownResponse";

interface Message {
  text: string;
  isUser: boolean;
  timestamp?: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const showToast = (message: string) => {
    const toast = document.createElement("div");
    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "#333";
    toast.style.color = "#fff";
    toast.style.padding = "8px 14px";
    toast.style.borderRadius = "6px";
    toast.style.fontSize = "14px";
    toast.style.zIndex = "9999";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = "1";
    });

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast("Copied to clipboard");
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  useEffect(() => {
    const textarea = document.querySelector('textarea');
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    }
  }, [input]);
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    
    const userMessage = { 
      text: userMsg, 
      isUser: true, 
      timestamp: getCurrentTime() 
    };
    setMessages(prev => [...prev, userMessage]);
    
    setIsLoading(true);

    try {
      const botMsg = await getGroqResponse(userMsg);
      const botMessage = { 
        text: botMsg, 
        isUser: false, 
        timestamp: getCurrentTime() 
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = { 
        text: "Sorry, I'm having trouble connecting. Please try again.", 
        isUser: false, 
        timestamp: getCurrentTime() 
      };
      setMessages(prev => [...prev, errorMessage]);
    }
    
    setIsLoading(false);
  };

  const quickQuestions = [
    "What projects has Mohamed worked on?",
    "Tell me about Mohamed's skills",
    "How can I contact Mohamed?",
    "What's Mohamed's experience?",
    "Tell me about the Quran app",
    "What AI projects has he done?"
  ];

  // Handle Escape key to exit fullscreen
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isFullscreen]);

  return (
    <>
      {/* Bot Toggle Button - Only show when not in fullscreen */}
      {!isFullscreen && (
        <div className="fixed bottom-6 right-6 z-[100]">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-14 h-14 rounded-full bg-gradient-to-r from-indigo-700 to-purple-800 text-white text-xl shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center border-3 border-slate-900/50 group"
          >
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'}`}></i>
            
            {/* Tooltip */}
            <div className="absolute -top-8 right-0 bg-slate-800/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap backdrop-blur-sm">
              AI Assistant
            </div>
          </button>
        </div>
      )}

      {/* Regular Chat Window - مع تعديلات الموبايل */}
      {isOpen && !isFullscreen && (
        <div className="fixed bottom-24 right-6 z-[100] w-[95vw] max-w-[420px] h-[85vh] max-h-[600px] glass rounded-2xl overflow-hidden shadow-2xl flex flex-col animate-slide-up border border-slate-700/50 backdrop-blur-xl">
          {/* Header */}
          <div className="p-3 sm:p-4 bg-gradient-to-r from-slate-800/90 to-slate-900/90 flex justify-between items-center border-b border-slate-600/50">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-700 flex items-center justify-center">
                <i className="fas fa-robot text-xs sm:text-sm text-white"></i>
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-slate-200">AI Assistant</h3>
                <p className="text-[10px] sm:text-xs text-slate-400">Online</p>
              </div>
            </div>
            
            {/* Control Buttons */}
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setIsFullscreen(true)}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-700/50 hover:bg-slate-600/50 flex items-center justify-center transition-colors text-slate-300"
                title="Fullscreen"
              >
                <i className="fas fa-expand-alt text-[10px] sm:text-xs"></i>
              </button>
              
              <button 
                onClick={() => setMessages([])}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-700/50 hover:bg-slate-600/50 flex items-center justify-center transition-colors text-slate-300"
                title="Clear chat"
              >
                <i className="fas fa-trash-alt text-[10px] sm:text-xs"></i>
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-700/50 hover:bg-slate-600/50 flex items-center justify-center transition-colors text-slate-300"
              >
                <i className="fas fa-times text-[10px] sm:text-xs"></i>
              </button>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div 
            ref={scrollRef} 
            className="flex-grow overflow-y-auto scroll-smooth bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-2 sm:p-3 space-y-2"
          >
            {/* Welcome Time Stamp */}
            <div className="text-center mb-3">
              <div className="inline-block px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-slate-700/30 to-slate-800/30 border border-slate-600/30">
                <p className="text-[10px] sm:text-xs text-slate-400">Today • {getCurrentTime()}</p>
              </div>
            </div>

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isUser ? 'justify-end' : 'justify-start'} gap-1 sm:gap-2`}>
                <div className={`flex flex-col ${m.isUser ? 'items-end' : 'items-start'} ${!m.isUser ? 'w-full max-w-none' : 'max-w-[85%]'}`}>
                  <div 
                    className={`px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm ${
                      m.isUser 
                        ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-xl rounded-br-none border border-slate-700/50' 
                        : 'text-slate-100'
                    } ${!m.isUser ? 'w-full pl-1 sm:pl-2 pr-1 sm:pr-2 pb-2 sm:pb-3 pt-1 sm:pt-2 border-t border-slate-700/20 bg-transparent' : ''}`}
                  >
                    {!m.isUser ? (
                      <MarkdownResponse text={m.text} />
                    ) : (
                      <p className="leading-relaxed">{m.text}</p>
                    )}
                    {!m.isUser && (
                      <div className="flex items-center gap-2 sm:gap-4 px-0 mt-1 sm:mt-2">
                        <button 
                          onClick={() => copyToClipboard(m.text)}
                          className="text-[10px] sm:text-xs text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-1 sm:gap-2 bg-slate-800/40 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-slate-700/50"
                        >
                          <i className="fas fa-copy text-[10px] sm:text-xs"></i>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start items-center gap-1 sm:gap-2">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-indigo-600/80 to-purple-600/80 flex items-center justify-center">
                  <i className="fas fa-robot text-[10px] sm:text-xs text-slate-100"></i>
                </div>
                <div className="flex flex-col">
                  <div className="p-1.5 sm:p-2">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-indigo-400/80 rounded-full animate-pulse"></div>
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-400/80 rounded-full animate-pulse animation-delay-200"></div>
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-indigo-400/80 rounded-full animate-pulse animation-delay-400"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Questions Suggestions - قبل أول رسالة فقط */}
            {messages.length === 0 && (
              <div className="mt-4">
                <p className="text-[10px] sm:text-xs text-slate-500 mb-2 text-center">Try asking:</p>
                <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
                  {quickQuestions.slice(0, 4).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInput(question);
                        setTimeout(() => handleSend(), 100);
                      }}
                      className="text-[10px] sm:text-xs text-left p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-indigo-500/40 hover:bg-slate-800/70 transition-all duration-300 text-slate-300"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-2 sm:p-3 border-t border-slate-700/50 bg-gradient-to-r from-slate-900/95 to-slate-950/95">
            <div className="flex gap-1.5 sm:gap-2">
<div className="relative flex-grow">
  <textarea 
    value={input}
    onChange={(e) => {
      setInput(e.target.value);
      const textarea = e.target;
      textarea.style.height = 'auto'; // reset height
      const maxHeight = 6 * 24; // 6 سطور × 24px لكل سطر
      textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
    }}
    onKeyDown={(e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    }}
    placeholder="Type your message..."
    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:border-indigo-500/50 text-xs sm:text-sm placeholder:text-slate-500/60 backdrop-blur-sm text-slate-200 resize-none min-h-[36px] sm:min-h-[44px] max-h-[144px] sm:max-h-[144px] leading-relaxed overflow-y-auto"
    rows={1}
  />
</div>

              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 bg-gradient-to-r from-indigo-700 to-purple-800 hover:from-indigo-800 hover:to-purple-900 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <i className="fas fa-spinner fa-spin text-[10px] sm:text-xs text-slate-200"></i>
                ) : (
                  <i className="fas fa-paper-plane text-[10px] sm:text-xs text-slate-200"></i>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Chat Window - مع تعديلات خاصة للموبايل */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
          {/* Fullscreen Header */}
          <div className="h-12 sm:h-16 bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 flex justify-between items-center px-3 sm:px-6 border-b border-slate-700/50">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-indigo-600 to-purple-700 flex items-center justify-center">
                <i className="fas fa-robot text-sm sm:text-lg text-white"></i>
              </div>
              <div className="max-w-[50vw] sm:max-w-none">
                <h1 className="text-sm sm:text-base font-bold text-slate-200 truncate">Mohamed Faisal (AI Assistant)</h1>
                <p className="text-[10px] sm:text-xs text-slate-400 truncate">Press ESC to exit (Fullscreen Mode)</p>
              </div>
            </div>
            
            {/* Fullscreen Control Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button 
                onClick={() => setMessages([])}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 flex items-center justify-center transition-colors text-slate-300"
                title="Clear chat"
              >
                <i className="fas fa-trash-alt text-xs sm:text-sm"></i>
              </button>
              <button 
                onClick={() => setIsFullscreen(false)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-indigo-700 to-purple-800 hover:from-indigo-800 hover:to-purple-900 flex items-center justify-center transition-all text-slate-200"
                title="Exit fullscreen"
              >
                <i className="fas fa-compress-alt text-xs sm:text-sm"></i>
              </button>
            </div>
          </div>

          {/* Fullscreen Chat Container */}
          <div className="flex h-[calc(100vh-3rem)] sm:h-[calc(100vh-4rem)]">
            {/* Left Sidebar - Quick Questions */}
            {messages.length === 0 && (
              <div className="hidden sm:block w-64 border-r border-slate-700/50 bg-slate-900/40 p-4">
                <div className="mt-4">
                  <h4 className="font-bold text-sm mb-3 text-slate-300">Quick Questions</h4>
                  <div className="space-y-1.5">
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setInput(question);
                          setTimeout(() => handleSend(), 100);
                        }}
                        className="w-full text-left p-2.5 rounded-lg bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/50 text-sm transition-all text-slate-300 hover:text-slate-100"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Chat Messages Area - Full Height */}
              <div 
                ref={scrollRef} 
                className="flex-1 overflow-y-auto scroll-smooth bg-gradient-to-b from-slate-900/30 to-slate-950/40 p-2 sm:p-5 space-y-2 sm:space-y-3"
              >
                {/* Quick Questions Suggestions في Fullscreen - قبل أول رسالة فقط */}
                {messages.length === 0 && (
                  <div className="block sm:hidden p-4">
                    <h4 className="font-bold text-sm mb-3 text-slate-300 text-center">Try asking:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {quickQuestions.slice(0, 4).map((question, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setInput(question);
                            setTimeout(() => handleSend(), 100);
                          }}
                          className="w-full text-left p-3 rounded-lg bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/50 text-sm transition-all text-slate-300 hover:text-slate-100"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.isUser ? 'justify-end' : 'justify-start'} gap-2 sm:gap-3`}>
                    <div className={`flex flex-col ${m.isUser ? 'items-end' : 'items-start'} ${!m.isUser ? 'w-full max-w-none' : 'max-w-[90%] sm:max-w-[70%]'}`}>
                      {/* Message bubble */}
                      <div 
                        className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm ${
                          m.isUser 
                            ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-br-none border border-slate-700/50' 
                            : 'text-slate-100'
                        } ${!m.isUser ? 'w-full px-3 sm:px-6 py-3 sm:py-4 border-t border-slate-700/30 bg-transparent' : ''}`}
                      >
                        {!m.isUser ? (
                          <MarkdownResponse text={m.text} />
                        ) : (
                          <p className="leading-relaxed">{m.text}</p>
                        )}
                      </div>

                      {/* Copy button for chatbot only */}
                      {!m.isUser && (
                        <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 mt-0">
                          <button 
                            onClick={() => copyToClipboard(m.text)}
                            className="text-[10px] sm:text-xs text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-1 sm:gap-2 bg-slate-800/40 px-1.5 py-1 sm:px-2 sm:py-1.5 rounded-lg border border-slate-700/50"
                          >
                            <i className="fas fa-copy text-xs"></i>
                          </button>
                        </div>
                      )}

                      {/* Timestamp & check only for user */}
                      {m.isUser && (
                        <div className="flex items-center gap-1 sm:gap-1.5 mt-2 sm:mt-3 mb-2 sm:mb-4">
                          <span className="text-[10px] sm:text-xs text-slate-500">{m.timestamp}</span>
                          <i className="fas fa-check text-emerald-500 text-[10px] sm:text-xs"></i>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {/* Loading Indicator */}
                {isLoading && (
                  <div className="flex justify-start items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-indigo-600/80 to-purple-600/80 flex items-center justify-center">
                      <i className="fas fa-robot text-xs sm:text-sm text-slate-100"></i>
                    </div>
                    <div className="flex flex-col">
                      <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-2 sm:p-3 rounded-xl rounded-bl-none border border-slate-700/50">
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-400/80 rounded-full animate-pulse"></div>
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-400/80 rounded-full animate-pulse animation-delay-200"></div>
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-400/80 rounded-full animate-pulse animation-delay-400"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Fullscreen Input Area */}
              <div className="p-2 sm:p-4 border-t border-slate-700/50 bg-gradient-to-r from-slate-900/95 to-slate-950/95">
                <div className="max-w-5xl mx-auto">
                  <div className="flex gap-2 sm:gap-3">
                  <div className="relative flex-1">
                    <textarea 
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        const textarea = e.target;
                        textarea.style.height = 'auto'; // reset height
                        const maxHeight = 10 * 24; // 10 سطور × 24px لكل سطر (adjust حسب line-height)
                        textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      placeholder="Type your message..."
                      className="flex-1 w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:border-indigo-500/50 text-xs sm:text-sm placeholder:text-slate-500/60 backdrop-blur-sm text-slate-200 resize-none box-border leading-relaxed overflow-y-auto"
                      rows={1}
                      style={{ maxHeight: '240px' }} // 10 سطور × 24px
                    />
                  </div>

                    <button 
                      onClick={handleSend}
                      disabled={isLoading || !input.trim()}
    className="w-8 sm:w-10 h-8 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 bg-gradient-to-r from-indigo-900 to-purple-900 hover:from-indigo-800 hover:to-purple-900 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      {isLoading ? (
                        <i className="fas fa-spinner fa-spin text-sm sm:text-base text-slate-200"></i>
                      ) : (
                        <i className="fas fa-paper-plane text-sm sm:text-base text-slate-200"></i>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;