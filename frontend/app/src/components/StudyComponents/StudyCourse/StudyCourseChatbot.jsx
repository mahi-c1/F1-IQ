import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Send, MessageCircle, X, Zap } from 'lucide-react';

// New SVG Icon component for Pit-Stop Pete
const PitStopPeteIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    <path d="M12 4c-3.86 0-7 3.14-7 7s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm0 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
    <path d="M12 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM7 11h2v2H7zM15 11h2v2h-2z" />
    <path d="M4.5 11.5h2v1h-2zM17.5 11.5h2v1h-2z" />
    <path d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 2.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5z" />
  </svg>
);

const StudyCourseChatbot = ({ subtopic }) => {

  
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedResponse, setDisplayedResponse] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'bot',
      message: `🏁 Hey there! I'm Pit-Stop Pete. I'm here to help you understand everything to know about F1`,
      timestamp: new Date()
    }
  ]);

  // Refs
  const typingIntervalRef = useRef(null);
  const endRef = useRef(null);

  // Scroll to bottom when new message or typing
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => clearInterval(typingIntervalRef.current);
  }, []);

  // Typing animation effect
  const streamResponse = useCallback((text, speed = 30) => {
    setIsTyping(true);
    setDisplayedResponse("");
    let i = 0;

    clearInterval(typingIntervalRef.current);
    typingIntervalRef.current = setInterval(() => {
      if (i < text.length) {
        setDisplayedResponse(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typingIntervalRef.current);
        setIsTyping(false);
        setChatHistory(prev => [...prev, { type: 'bot', message: text, timestamp: new Date() }]);
        setDisplayedResponse("");
      }
    }, speed);
  }, []);

  const handleFetchResponse = useCallback((userMessage) => {
    setIsLoading(true);

    const prompt_information = {
      question: userMessage.message,
    };

    fetch('http://localhost:8000/quiz/explain', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prompt_information)
    })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => {
        streamResponse(data.feedback);
      })
      .catch(err => {
        console.error('Error during fetch', err);
        setChatHistory(prev => [...prev, {
          type: 'bot',
          message: "🔧 Oops! Looks like I hit a technical DNF (Did Not Finish). Let's try that again, shall we?",
          timestamp: new Date()
        }]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [streamResponse]);

  const handleSubmit = (event) => {
    if (event) event.preventDefault();
    const trimmedInput = userInput.trim();
    if (!trimmedInput) return;

    const userMessage = { type: 'user', message: trimmedInput, timestamp: new Date() };
    setChatHistory(prev => [...prev, userMessage]);
    setUserInput("");
    handleFetchResponse(userMessage);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button
            aria-label="Open chat with Pit-Stop Pete"
            onClick={() => setIsOpen(true)}
            className="group relative p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 bg-red-500 hover:bg-red-600"
          >
            <MessageCircle className="w-6 h-6 text-white" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse">
              <Zap className="w-3 h-3 text-red-600 ml-0.5 mt-0.5" />
            </div>
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Chat with Pit-Stop Pete! 🏁
            </div>
          </button>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[450px] flex flex-col border-2 rounded-2xl shadow-2xl z-50 transition-all duration-300 bg-white text-gray-900 border-red-400 dark:bg-gray-900 dark:text-white dark:border-red-500">
          
          {/* Header */}
          <div className="p-3 border-b-2 flex items-center justify-between bg-red-500 border-red-400 dark:bg-red-600 dark:border-red-500 rounded-t-[14px]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <PitStopPeteIcon className="w-8 h-8 text-red-500" />
              </div>
              <div>
                <h3 className="font-bold text-white">Pit-Stop Pete</h3>
                <p className="text-red-100 text-xs">Your F1 Study Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-red-400/50 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`flex items-end gap-2 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.type === 'bot' && <PitStopPeteIcon className="w-6 h-6 text-red-500 dark:text-red-400" />}
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.type === 'user' 
                    ? 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-white rounded-br-none' 
                    : 'bg-red-500 text-white dark:bg-red-600 rounded-bl-none'
                }`}>
                  {msg.message}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <PitStopPeteIcon className="w-6 h-6 text-red-500 dark:text-red-400" />
                <div className="p-3 rounded-2xl rounded-bl-none bg-red-500 text-white dark:bg-red-600">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Live Typing Display */}
            {isTyping && (
              <div className="flex items-end gap-2 justify-start">
                <PitStopPeteIcon className="w-6 h-6 text-red-500 dark:text-red-400" />
                <div className="max-w-[80%] p-3 rounded-2xl rounded-bl-none text-sm bg-red-500 text-white dark:bg-red-600">
                  {displayedResponse}
                  <span className="inline-block w-1 animate-pulse bg-white ml-1" style={{ height: '1em' }}></span>
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Section */}
          <div className="p-4 border-t-2 border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSubmit} className="flex space-x-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask Pete about your studies..."
                aria-label="Type your message"
                className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm bg-gray-50 text-gray-900 border-gray-300 dark:bg-gray-800 dark:text-white dark:border-gray-600"
                disabled={isLoading || isTyping}
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isLoading || isTyping}
                className="p-2 rounded-lg transition-all duration-200 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-600 dark:disabled:text-gray-400 bg-red-500 hover:bg-red-600 text-white enabled:transform enabled:hover:scale-105"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default StudyCourseChatbot;
