import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { ChatMessageItem } from './components/ChatMessageItem';
import { ChatMessage } from './types';
import { askSahakarBodhStream, parseModelTopic } from './services/geminiService';
import { Send, Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: 'initial-greeting',
        role: 'model',
        content: `Hello! I am Sahakar Bodh. How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const toggleSpeechRecognition = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your message.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputPrompt((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSendMessage = async () => {
    const query = inputPrompt.trim();
    if (!query || isLoading) return;

    setErrorNotice(null);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const botMessageId = `bot-${Date.now()}`;
    const botPlaceholder: ChatMessage = {
      id: botMessageId,
      role: 'model',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMessage, botPlaceholder]);
    setInputPrompt('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        text: m.content,
      }));

      let accumulatedText = '';
      await askSahakarBodhStream(conversationHistory, query, (chunk) => {
        accumulatedText = chunk;
        const { topic, cleanText } = parseModelTopic(accumulatedText);

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? {
                  ...msg,
                  content: cleanText,
                  topic,
                  isStreaming: true,
                }
              : msg
          )
        );
      });

      const { topic, cleanText } = parseModelTopic(accumulatedText);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMessageId
            ? {
                ...msg,
                content: cleanText,
                topic,
                isStreaming: false,
              }
            : msg
        )
      );
    } catch (err: any) {
      console.error('Error in handleSendMessage:', err);
      setErrorNotice('Connection issue. Please try again.');
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMessageId
            ? {
                ...msg,
                content:
                  'I am unable to retrieve the information right now. Please try again.',
                isStreaming: false,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `greeting-${Date.now()}`,
        role: 'model',
        content: `Hello! I am Sahakar Bodh. How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setErrorNotice(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-sage-50 text-gray-900 font-sans">
      <Header onResetChat={handleResetChat} messageCount={messages.length} />

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4 flex flex-col justify-between">
        <div className="flex-1 overflow-y-auto space-y-3 pb-3">
          {messages.map((message) => (
            <ChatMessageItem key={message.id} message={message} />
          ))}

          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="flex items-center gap-2 text-sage-700 text-xs py-2 px-3.5 bg-white rounded-2xl border border-sage-200 w-fit shadow-xs animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-sage-600" />
              <span>Sahakar Bodh is retrieving information...</span>
            </div>
          )}

          {errorNotice && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorNotice}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="sticky bottom-3 z-20 pt-1">
          <div className="bg-white rounded-2xl border border-sage-300 shadow-sm p-1.5 transition-all focus-within:ring-2 focus-within:ring-sage-500/20 focus-within:border-sage-600">
            <div className="flex items-end gap-1.5">
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputPrompt}
                onChange={(e) => {
                  setInputPrompt(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type your message in any language..."
                className="flex-1 resize-none bg-transparent py-2 px-3 text-sm text-gray-900 placeholder:text-sage-400 focus:outline-none max-h-32 leading-relaxed"
              />

              <button
                type="button"
                onClick={toggleSpeechRecognition}
                className={`p-2 rounded-xl transition-all ${
                  isListening
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'text-sage-600 hover:text-sage-900 hover:bg-sage-100'
                }`}
                title={isListening ? 'Listening...' : 'Voice message'}
                aria-label="Voice input"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <button
                type="button"
                disabled={!inputPrompt.trim() || isLoading}
                onClick={handleSendMessage}
                className={`p-2 rounded-xl transition-all flex items-center justify-center ${
                  !inputPrompt.trim() || isLoading
                    ? 'bg-sage-100 text-sage-300 cursor-not-allowed'
                    : 'bg-sage-700 hover:bg-sage-800 text-white shadow-xs active:scale-95'
                }`}
                title="Send"
                aria-label="Send message"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
