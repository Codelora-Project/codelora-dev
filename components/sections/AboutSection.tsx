'use client';

import React from 'react';
import { Users, CheckCircle } from 'lucide-react';
import StatsCard3D from '@/components/ui/StatsCard3D';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';

export default function AboutSection() {
  const { contentConfig } = usePublicSettings();
  const content = contentConfig.sections.about;
  return (
    <section id="tentang" className="py-16 md:py-24 bg-white border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Users className="w-3.5 h-3.5" />
              <span>{content.eyebrow}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              {content.title}
            </h2>

            {content.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans">
                {paragraph}
              </p>
            ))}

            {/* Checklist highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-zinc-800">
              {content.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Interactive Code Stat Card */}
          <div className="lg:col-span-5">
            <StatsCard3D />
          </div>
        </div>
      </div>
    </section>
  );
}
