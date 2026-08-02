'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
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
  Sparkles,
} from 'lucide-react';

interface TechItem {
  name: string;
  category: string;
  icon: React.ReactNode;
}

const TECH_STACKS: TechItem[] = [
  { name: 'Next.js 14/15', category: 'Fullstack', icon: <Globe className="w-4 h-4 text-amber-400" /> },
  { name: 'React.js', category: 'Frontend', icon: <Code2 className="w-4 h-4 text-cyan-400" /> },
  { name: 'Laravel 11', category: 'PHP Framework', icon: <Flame className="w-4 h-4 text-rose-500" /> },
  {
    name: 'Node.js & Express',
    category: 'Backend API',
    icon: <Server className="w-4 h-4 text-emerald-400" />,
  },
  { name: 'TypeScript', category: 'Type Safety', icon: <FileCode className="w-4 h-4 text-blue-400" /> },
  { name: 'Tailwind CSS v4', category: 'Styling UI', icon: <Layers className="w-4 h-4 text-sky-400" /> },
  { name: 'Python & FastAPI', category: 'AI & Data', icon: <Cpu className="w-4 h-4 text-yellow-400" /> },
  { name: 'MySQL & PostgreSQL', category: 'Database', icon: <Database className="w-4 h-4 text-blue-300" /> },
  { name: 'Vue.js & Nuxt', category: 'Frontend', icon: <Boxes className="w-4 h-4 text-emerald-400" /> },
  { name: 'Docker & Linux', category: 'DevOps', icon: <Shield className="w-4 h-4 text-indigo-400" /> },
  { name: 'Firebase & Supabase', category: 'BaaS & Auth', icon: <Zap className="w-4 h-4 text-amber-300" /> },
  { name: 'CodeIgniter 4', category: 'PHP Web', icon: <Terminal className="w-4 h-4 text-orange-500" /> },
];

export default function TechMarqueeSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  // 3D Perspective Tilt Transform
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  // Specular Glare Reflection Light Tracking
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const marqueeItems = [...TECH_STACKS, ...TECH_STACKS];

  return (
    <section className="py-8 bg-stone-100 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ perspective: '1200px' }}>
        {/* Floating 3D Parallax Badge Top-Right */}
        <div className="absolute -top-3 right-10 z-40 bg-zinc-950 text-amber-400 text-[11px] font-mono font-bold px-3 py-1 rounded-xl border border-amber-400/40 shadow-lg flex items-center gap-1.5 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>Tech Stack Dukungan</span>
        </div>

        {/* 3D Metallic Glass Deck Container (strictly overflow-hidden) */}
        <motion.div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          initial={{ rotateX: 4, rotateY: -4 }}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          className="relative bg-zinc-900/95 text-white rounded-3xl p-5 sm:p-6 border border-zinc-700/80 shadow-2xl shadow-black/60 overflow-hidden backdrop-blur-xl select-none"
        >
          {/* Dynamic Specular Glare Overlay */}
          <motion.div
            className="absolute inset-0 rounded-3xl pointer-events-none z-30 opacity-20 mix-blend-overlay"
            style={{
              background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 60%)`,
            }}
          />

          {/* Marquee Ticker Track */}
          <div className="relative z-10 flex animate-marquee-infinite items-center gap-3 py-1">
            {marqueeItems.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 bg-zinc-950/95 text-zinc-100 px-4 py-2 rounded-xl border border-zinc-700/80 shadow-lg shrink-0 hover:border-amber-400 hover:bg-zinc-900 transition-all cursor-pointer group/badge"
              >
                {tech.icon}
                <span className="text-xs font-mono font-bold text-zinc-100 group-hover/badge:text-amber-400 transition-colors">
                  {tech.name}
                </span>
                <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/30 px-1.5 py-0.5 rounded font-semibold">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>

          {/* Left & Right Gradient Blur Mask */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-transparent z-20 pointer-events-none rounded-l-3xl" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-zinc-900 via-zinc-900/90 to-transparent z-20 pointer-events-none rounded-r-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
