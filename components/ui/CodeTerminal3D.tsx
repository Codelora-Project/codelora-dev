'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import TerminalTabs from '@/components/ui/terminal/TerminalTabs';
import TerminalOutputConsole from '@/components/ui/terminal/TerminalOutputConsole';
import { playClickSound, playSuccessSound } from '@/lib/audio';
import { Sparkles, Play, Clock, Code2 } from 'lucide-react';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';

const TECH_OPTIONS = ['Next.js 15 & React', 'Laravel 11 & Vue', 'Node.js & Express', 'Python & FastAPI'];
const DEADLINE_OPTIONS = ['Express (1 Hari)', 'H-2 Sidang', 'Normal (3-5 Hari)'];

export default function CodeTerminal3D() {
  const settings = usePublicSettings();
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'code' | 'logs'>('code');

  // Interactive Configuration State
  const [selectedTech, setSelectedTech] = useState('Next.js 15 & React');
  const [selectedDeadline, setSelectedDeadline] = useState('Express (1 Hari)');
  const [isRunning, setIsRunning] = useState(false);

  // Dynamic execution logs generator
  const [logs, setLogs] = useState<string[]>([
    'Initializing Codelora Dev Engine v4.2...',
    'Connecting to student task specifications...',
    `Configured Stack: ${selectedTech}`,
    `Configured Deadline: ${selectedDeadline}`,
    `${settings.contentConfig.footer.highlights[0] ?? 'Dukungan revisi'}: ACTIVE`,
    'Pengerjaan Selesai 100% — Siap Sidang & Demo!',
  ]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleRunCode = () => {
    playClickSound();
    setIsRunning(true);
    setActiveTab('code');

    setTimeout(() => {
      setLogs([
        `[${new Date().toLocaleTimeString()}] ⚡ Compiling project for ${selectedTech}...`,
        `[${new Date().toLocaleTimeString()}] ⏱️ Allocated Senior Developer for Deadline: ${selectedDeadline}`,
        `[${new Date().toLocaleTimeString()}] 🔒 Applied Clean Code Architecture & Plagiarism Protection`,
        `[${new Date().toLocaleTimeString()}] 📚 Generated Database ERD & API Documentation`,
        `[${new Date().toLocaleTimeString()}] ✅ STATUS 200 OK — Program ${selectedTech} BERHASIL DISIAPKAN!`,
      ]);
      setIsRunning(false);
      setActiveTab('logs');
      playSuccessSound();
    }, 1200);
  };

  return (
    <div style={{ perspective: '1200px' }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ rotateX: 4, rotateY: -4 }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.2 }}
        className="relative bg-zinc-900/95 text-white rounded-3xl border border-zinc-700/80 shadow-2xl shadow-black/80 overflow-visible backdrop-blur-xl select-none"
      >
        {/* Floating Badge Top Right */}
        <div
          className="absolute -top-3.5 right-6 z-40 bg-zinc-950 text-amber-400 text-[11px] font-mono font-bold px-3 py-1 rounded-xl border border-amber-400/40 shadow-lg flex items-center gap-1.5 backdrop-blur-md"
          style={{ transform: 'translateZ(45px)' }}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>Interactive Code Playground</span>
        </div>

        {/* Terminal Header Tabs Sub-component */}
        <div style={{ transform: 'translateZ(30px)' }}>
          <TerminalTabs
            activeTab={activeTab}
            setActiveTab={(tab) => {
              playClickSound();
              setActiveTab(tab);
            }}
            fileName="solusiSkripsi.ts"
            onRunCode={handleRunCode}
            isRunning={isRunning}
          />
        </div>

        {/* Terminal Body Content */}
        <div style={{ transform: 'translateZ(20px)' }}>
          {activeTab === 'code' ? (
            <div className="p-4 sm:p-5 font-mono text-xs overflow-x-auto bg-zinc-950/95 rounded-b-3xl min-h-[320px] leading-relaxed text-zinc-300 space-y-4">
              {/* Interactive Configuration Selectors */}
              <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Konfigurasi Skenario Skripsi / Tugas:</span>
                  </span>
                  <span className="text-zinc-500">Klik Opsi Di Bawah ⤵</span>
                </div>

                {/* Tech Stack Selector Pills */}
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {TECH_OPTIONS.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => {
                        playClickSound();
                        setSelectedTech(tech);
                      }}
                      className={`px-2.5 py-1 rounded-md border font-bold transition-all ${
                        selectedTech === tech
                          ? 'bg-amber-400 text-zinc-950 border-amber-300 shadow-md'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>

                {/* Deadline Selector Pills */}
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  <span className="text-zinc-400 font-bold flex items-center gap-1 self-center mr-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>Target:</span>
                  </span>
                  {DEADLINE_OPTIONS.map((dl) => (
                    <button
                      key={dl}
                      onClick={() => {
                        playClickSound();
                        setSelectedDeadline(dl);
                      }}
                      className={`px-2.5 py-1 rounded-md border font-bold transition-all ${
                        selectedDeadline === dl
                          ? 'bg-emerald-400 text-zinc-950 border-emerald-300 shadow-md'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {dl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Snippet Display */}
              <div className="pt-1">
                <pre className="text-amber-300/90 whitespace-pre-wrap font-mono text-[11px] sm:text-xs">
                  {`import { CodeloraDev } from '@codelora/core';

export async function handleMahasiswaTugas() {
  const dev = new CodeloraDev({
    techStack: '${selectedTech}',
    deadlineTarget: '${selectedDeadline}',
    dukunganRevisi: true,
    bimbinganOneOnOne: true,
  });

  const result = await dev.executeProject();
  return result.status; // 'READY_FOR_SIDANG'
}`}
                </pre>
              </div>

              {/* Run Execution CTA Bar */}
              <div className="pt-2">
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-extrabold text-xs py-2.5 rounded-xl shadow-lg transition-all border border-amber-300 flex items-center justify-center gap-2"
                >
                  <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
                  <span>
                    {isRunning
                      ? 'Menganalisis & Kompilasi Skenario...'
                      : 'Jalankan Simulasi Kode Ini (Run ▶)'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <TerminalOutputConsole
              logs={logs}
              selectedTech={selectedTech}
              selectedDeadline={selectedDeadline}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
