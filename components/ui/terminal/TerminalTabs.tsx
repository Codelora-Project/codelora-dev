'use client';

import React from 'react';
import { Terminal, Code, Play } from 'lucide-react';

interface TerminalTabsProps {
  activeTab: 'code' | 'logs';
  setActiveTab: (tab: 'code' | 'logs') => void;
  fileName: string;
  onRunCode: () => void;
  isRunning: boolean;
}

export default function TerminalTabs({
  activeTab,
  setActiveTab,
  fileName,
  onRunCode,
  isRunning,
}: TerminalTabsProps) {
  return (
    <div className="bg-zinc-950 rounded-t-3xl px-3 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-800 flex items-center justify-between gap-2 font-mono text-xs select-none">
      {/* Mac Traffic Lights & File Tab */}
      <div className="flex items-center space-x-1.5 sm:space-x-2 truncate">
        <span className="w-3 h-3 rounded-full bg-red-500 inline-block shrink-0" />
        <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block shrink-0" />
        <span className="w-3 h-3 rounded-full bg-green-500 inline-block shrink-0" />
        <span className="text-zinc-400 ml-1.5 sm:ml-2 font-semibold flex items-center gap-1.5 truncate text-[11px] sm:text-xs">
          <Code className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">{fileName}</span>
        </span>
      </div>

      {/* Tab Switcher Buttons & Run Code Action */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => setActiveTab('code')}
          className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-bold transition-colors flex items-center gap-1 ${
            activeTab === 'code'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Code className="w-3 h-3" />
          <span className="hidden sm:inline">Editor Kode</span>
          <span className="sm:hidden">Kode</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-bold transition-colors flex items-center gap-1 ${
            activeTab === 'logs'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
          }`}
        >
          <Terminal className="w-3 h-3 text-emerald-400" />
          <span className="hidden sm:inline">Output Log</span>
          <span className="sm:hidden">Logs</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </button>

        {/* Run Code Play Button */}
        <button
          onClick={onRunCode}
          disabled={isRunning}
          className={`px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold transition-all flex items-center gap-1 shadow-md border ${
            isRunning
              ? 'bg-amber-500/50 text-zinc-900 border-amber-400 cursor-wait'
              : 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950 border-emerald-300'
          }`}
          title="Jalankan Simulasi Koding Codelora Dev"
        >
          <Play className={`w-3 h-3 fill-current ${isRunning ? 'animate-spin' : ''}`} />
          <span>{isRunning ? 'Running...' : 'Run ▶'}</span>
        </button>
      </div>
    </div>
  );
}
