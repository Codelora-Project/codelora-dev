'use client';

import React from 'react';
import { Terminal, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';

interface TerminalOutputConsoleProps {
  logs: string[];
}

export default function TerminalOutputConsole({ logs }: TerminalOutputConsoleProps) {
  return (
    <div className="p-4 sm:p-5 font-mono text-xs text-zinc-300 space-y-3 bg-zinc-950/90 rounded-b-2xl min-h-[300px] flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-amber-400">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Codelora Dev Runtime Environment v4.2</span>
          </span>
          <span className="text-[10px] text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded">
            ● READY FOR SIDANG
          </span>
        </div>

        <div className="space-y-1.5 pt-2">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="text-zinc-500 font-bold shrink-0">&gt;</span>
              <span className={log.includes('BERHASIL') || log.includes('100%') ? 'text-emerald-300 font-bold' : log.includes('Garansi') ? 'text-amber-300 font-bold' : 'text-zinc-300'}>
                {log}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 mt-4 flex items-center justify-between text-[11px] text-zinc-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Garansi Revisi Dosen sampai Sidang</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Clean Code Standard</span>
        </div>
      </div>
    </div>
  );
}
