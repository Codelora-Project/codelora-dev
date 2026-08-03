'use client';

import React from 'react';
import { Terminal, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { usePublicSettings, useWhatsAppLink } from '@/components/providers/PublicSettingsProvider';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

interface TerminalOutputConsoleProps {
  logs: string[];
  selectedTech: string;
  selectedDeadline: string;
}

export default function TerminalOutputConsole({
  logs,
  selectedTech,
  selectedDeadline,
}: TerminalOutputConsoleProps) {
  const settings = usePublicSettings();
  const waMessage = `${settings.contentConfig.whatsappTemplates.general} Tech stack: ${selectedTech}. Target: ${selectedDeadline}.`;
  const waLink = useWhatsAppLink(undefined, waMessage);

  return (
    <div className="p-3.5 sm:p-5 font-mono text-xs text-zinc-300 space-y-3 bg-zinc-950/95 rounded-b-3xl min-h-[320px] flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5 text-zinc-400">
          <span className="flex items-center gap-1.5 font-bold text-amber-400 text-[11px] sm:text-xs">
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Codelora Dev Engine v4.2 — Execution Logs</span>
          </span>
          <span className="text-[10px] text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded font-bold">
            ● READY FOR SIDANG
          </span>
        </div>

        <div className="space-y-2 pt-1 font-mono text-[11px] sm:text-xs">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="text-amber-400 font-bold shrink-0">&gt;</span>
              <span
                className={
                  log.includes('STATUS 200') || log.includes('100%') || log.includes('BERHASIL')
                    ? 'text-emerald-300 font-bold'
                    : log.includes('Garansi') || log.includes('LIVE')
                      ? 'text-amber-300 font-bold'
                      : 'text-zinc-300'
                }
              >
                {log}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-zinc-800">
        <div className="bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{settings.contentConfig.footer.highlights[0] ?? 'Dukungan sesuai kesepakatan'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Clean Code &amp; Anti-Plagiasi</span>
          </div>
        </div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg transition-all border border-amber-300 w-full"
        >
          <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
          <span>Konsultasi Skenario Ini via WA ({selectedDeadline})</span>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-950" />
        </a>
      </div>
    </div>
  );
}
