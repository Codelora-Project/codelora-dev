'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import type { FAQItem } from '@/types';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';

export default function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const content = usePublicSettings().contentConfig.sections.faq;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-stone-100 border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3 border border-amber-200">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{content.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
            {content.title}
          </h2>
          <p className="text-sm text-zinc-600 mt-2">{content.description}</p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-zinc-50/80 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  id={`faq-button-${faq.id}`}
                >
                  <span className="text-base font-bold text-zinc-900 flex items-center gap-2">
                    <span className="text-amber-500 font-mono text-sm">?</span>
                    <span>{faq.pertanyaan}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-button-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 bg-stone-50/50">
                        {faq.jawaban}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {faqs.length === 0 && (
            <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
              Belum ada FAQ yang dipublikasikan.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
