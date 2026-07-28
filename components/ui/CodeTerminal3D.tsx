'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import TerminalTabs from '@/components/ui/terminal/TerminalTabs';
import TerminalOutputConsole from '@/components/ui/terminal/TerminalOutputConsole';
import { Sparkles, Terminal } from 'lucide-react';

const MOCK_CODE_SNIPPET = `import { CodeloraDev } from '@codelora/core';

// Solusi Cepat & Terjangkau Tugas Web / Skripsi Mahasiswa
export async function handleMahasiswaTugas(tugas: StudentTask) {
  const dev = new CodeloraDev({
    garansiRevisi: true,
    bimbinganOneOnOne: true,
    hargaMahasiswa: true,
  });

  // Eksekusi Pengerjaan Express 1 - 3 Hari
  const result = await dev.solveTugas({
    deadline: tugas.deadline,
    techStack: ['Next.js', 'React', 'Laravel', 'Python'],
    bebasPlagiasi: true,
  });

  return result.status === 'READY_FOR_SIDANG';
}`;

const MOCK_LOGS = [
  'Initializing Codelora Dev Engine v4.2...',
  'Connecting to student task specifications...',
  'Compiling clean architecture code (Next.js 14 & Tailwind v4)...',
  'Garansi Revisi Dosen & Pendampingan 1-on-1: ACTIVE',
  'Pengerjaan Selesai 100% — Siap Sidang & Demo!',
];

export default function CodeTerminal3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'code' | 'logs'>('code');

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
          <span>Real-Time Code Engine</span>
        </div>

        {/* Terminal Header Tabs Sub-component */}
        <div style={{ transform: 'translateZ(30px)' }}>
          <TerminalTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            fileName="solusiSkripsi.ts"
          />
        </div>

        {/* Terminal Body Content */}
        <div style={{ transform: 'translateZ(20px)' }}>
          {activeTab === 'code' ? (
            <div className="p-4 sm:p-5 font-mono text-xs overflow-x-auto bg-zinc-950/90 rounded-b-2xl min-h-[300px] leading-relaxed text-zinc-300">
              <pre className="text-amber-300/90 whitespace-pre-wrap font-mono">
                {MOCK_CODE_SNIPPET}
              </pre>
            </div>
          ) : (
            <TerminalOutputConsole logs={MOCK_LOGS} />
          )}
        </div>
      </motion.div>
    </div>
  );
}
