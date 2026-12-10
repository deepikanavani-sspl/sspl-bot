import React from 'react';
import { Landmark, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onResetChat: () => void;
  messageCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onResetChat, messageCount }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-sage-200 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-sage-700 text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <Landmark className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <h1 className="text-base font-bold text-sage-950 flex items-center gap-1.5 leading-tight">
              सहकार बोध
              <span className="text-xs font-normal text-sage-600">| Sahakar Bodh</span>
            </h1>
            <p className="text-[11px] text-sage-600">SSPL Assistant</p>
          </div>
        </div>

        {messageCount > 1 && (
          <button
            onClick={onResetChat}
            className="p-2 rounded-xl text-sage-600 hover:text-sage-900 hover:bg-sage-100 transition-colors"
            title="Start over"
            aria-label="New chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
};
