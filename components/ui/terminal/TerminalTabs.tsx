'use client';

import React from 'react';
import { Terminal, Code, Sparkles } from 'lucide-react';

interface TerminalTabsProps {
  activeTab: 'code' | 'logs';
  setActiveTab: (tab: 'code' | 'logs') => void;
  fileName: string;
}

export default function TerminalTabs({ activeTab, setActiveTab, fileName }: TerminalTabsProps) {
  return (
    <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-3 font-mono text-xs select-none">
      {/* Mac Traffic Lights & File Tab */}
      <div className="flex items-center space-x-2 truncate">
        <span className="w-3 h-3 rounded-full bg-red-500 inline-block shrink-0" />
        <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block shrink-0" />
        <span className="w-3 h-3 rounded-full bg-green-500 inline-block shrink-0" />
        <span className="text-zinc-400 ml-2 font-semibold flex items-center gap-1.5 truncate">
          <Code className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{fileName}</span>
        </span>
      </div>

      {/* Tab Switcher Buttons */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => setActiveTab('code')}
          className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors flex items-center gap-1 ${
            activeTab === 'code'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Code className="w-3 h-3" />
          <span>Source Code</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors flex items-center gap-1 ${
            activeTab === 'logs'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Terminal className="w-3 h-3 text-emerald-400" />
          <span>Execution Output</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      </div>
    </div>
  );
}
