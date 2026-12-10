import React from 'react';
import { ChatMessage } from '../types';
import { Sparkles, User } from 'lucide-react';

interface ChatMessageItemProps {
  message: ChatMessage;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Simple clean markdown parsing (bold and bullet points)
  const renderFormattedContent = (text: string) => {
    const lines = text.split('\n');

    return lines.map((line, idx) => {
      // Bullet list items
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        const cleanLine = line.trim().substring(2);
        return (
          <li key={idx} className="ml-4 list-disc my-1 leading-relaxed">
            {parseInlineMarkdown(cleanLine)}
          </li>
        );
      }

      // Numbered list items
      const numMatch = line.trim().match(/^(\d+)\.\s+(.*)/);
      if (numMatch) {
        return (
          <li key={idx} className="ml-4 list-decimal my-1 leading-relaxed">
            {parseInlineMarkdown(numMatch[2])}
          </li>
        );
      }

      // Empty spacing
      if (line.trim() === '') {
        return <div key={idx} className="h-1.5" />;
      }

      return (
        <p key={idx} className="my-1 leading-relaxed">
          {parseInlineMarkdown(line)}
        </p>
      );
    });
  };

  const parseInlineMarkdown = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className={`font-semibold ${isUser ? 'text-white' : 'text-gray-950'}`}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`flex max-w-[90%] sm:max-w-[80%] items-start gap-2.5 ${
          isUser ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {/* Simple Avatar */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs shadow-sm ${
            isUser ? 'bg-sage-700 text-white' : 'bg-white text-sage-800 border border-sage-200'
          }`}
        >
          {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-sage-600" />}
        </div>

        {/* Bubble */}
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm transition-all ${
            isUser
              ? 'bg-sage-700 text-white rounded-tr-none'
              : 'bg-white border border-sage-200 text-gray-900 rounded-tl-none'
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div>{renderFormattedContent(message.content)}</div>
          )}

          <div
            className={`text-[10px] mt-1.5 text-right ${
              isUser ? 'text-sage-200' : 'text-sage-400'
            }`}
          >
            {message.timestamp}
          </div>
        </div>
      </div>
    </div>
  );
};
