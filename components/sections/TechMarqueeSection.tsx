'use client';

import React from 'react';
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Zap,
  Terminal,
  Globe,
  Boxes,
  Flame,
  Shield,
  FileCode,
} from 'lucide-react';

interface TechItem {
  name: string;
  category: string;
  icon: React.ReactNode;
  accentBg: string;
  accentText: string;
}

const TECH_STACKS: TechItem[] = [
  { name: 'Next.js 14/15', category: 'Fullstack', icon: <Globe className="w-4 h-4 text-amber-600" />, accentBg: 'bg-amber-100', accentText: 'text-amber-900 border-amber-200' },
  { name: 'React.js', category: 'Frontend', icon: <Code2 className="w-4 h-4 text-sky-600" />, accentBg: 'bg-sky-100', accentText: 'text-sky-900 border-sky-200' },
  { name: 'Laravel 11', category: 'PHP Framework', icon: <Flame className="w-4 h-4 text-rose-600" />, accentBg: 'bg-rose-100', accentText: 'text-rose-900 border-rose-200' },
  { name: 'Node.js & Express', category: 'Backend API', icon: <Server className="w-4 h-4 text-emerald-600" />, accentBg: 'bg-emerald-100', accentText: 'text-emerald-900 border-emerald-200' },
  { name: 'TypeScript', category: 'Type Safety', icon: <FileCode className="w-4 h-4 text-blue-600" />, accentBg: 'bg-blue-100', accentText: 'text-blue-900 border-blue-200' },
  { name: 'Tailwind CSS v4', category: 'Styling UI', icon: <Layers className="w-4 h-4 text-cyan-600" />, accentBg: 'bg-cyan-100', accentText: 'text-cyan-900 border-cyan-200' },
  { name: 'Python & FastAPI', category: 'AI & Data', icon: <Cpu className="w-4 h-4 text-amber-600" />, accentBg: 'bg-amber-100', accentText: 'text-amber-900 border-amber-200' },
  { name: 'MySQL & PostgreSQL', category: 'Database', icon: <Database className="w-4 h-4 text-indigo-600" />, accentBg: 'bg-indigo-100', accentText: 'text-indigo-900 border-indigo-200' },
  { name: 'Vue.js & Nuxt', category: 'Frontend', icon: <Boxes className="w-4 h-4 text-emerald-600" />, accentBg: 'bg-emerald-100', accentText: 'text-emerald-900 border-emerald-200' },
  { name: 'Docker & Linux', category: 'DevOps', icon: <Shield className="w-4 h-4 text-slate-700" />, accentBg: 'bg-slate-200', accentText: 'text-slate-800 border-slate-300' },
  { name: 'Firebase & Supabase', category: 'BaaS & Auth', icon: <Zap className="w-4 h-4 text-amber-600" />, accentBg: 'bg-amber-100', accentText: 'text-amber-900 border-amber-200' },
  { name: 'CodeIgniter 4', category: 'PHP Web', icon: <Terminal className="w-4 h-4 text-orange-600" />, accentBg: 'bg-orange-100', accentText: 'text-orange-900 border-orange-200' },
];

export default function TechMarqueeSection() {
  // Duplicate array for seamless infinite looping
  const marqueeItems = [...TECH_STACKS, ...TECH_STACKS];

  return (
    <div className="bg-stone-200/60 border-y border-stone-300/80 py-3 relative overflow-hidden select-none backdrop-blur-md">
      {/* Left & Right Gradient Blur Overlays matching the stone page background */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-stone-200 via-stone-200/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-stone-200 via-stone-200/80 to-transparent z-10 pointer-events-none" />

      {/* Infinite Marquee Ticker Track */}
      <div className="flex animate-marquee-infinite items-center gap-3">
        {marqueeItems.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 bg-white text-zinc-900 px-3.5 py-1.5 rounded-xl border border-stone-300/90 shadow-sm shrink-0 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group"
          >
            {tech.icon}
            <span className="text-xs font-mono font-bold text-zinc-900 group-hover:text-amber-600 transition-colors">
              {tech.name}
            </span>
            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${tech.accentBg} ${tech.accentText}`}>
              {tech.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
