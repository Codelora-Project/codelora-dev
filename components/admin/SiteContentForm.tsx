'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calculator,
  ChartNoAxesColumn,
  ChevronDown,
  Eye,
  FileText,
  House,
  Link2,
  MessageCircle,
  PanelsTopLeft,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Workflow,
  X,
} from 'lucide-react';
import AdminPageHeader from './AdminPageHeader';
import { useAdminData } from './AdminDataProvider';
import { DEFAULT_SITE_CONTENT_CONFIG } from '@/lib/content/defaults';
import { renderMessageTemplate } from '@/lib/whatsapp';
import type { ContentLink, ProductCategory, SectionCopy, SiteContentConfig } from '@/types';

type TabKey = 'homepage' | 'process' | 'calculator' | 'stats' | 'whatsapp' | 'footer';
type HomepagePreviewKey =
  'hero' | 'featured' | 'calculator' | 'testimonials' | 'faq' | 'about' | 'customRequest' | 'b2b';

const homepagePreviewOptions = [
  { key: 'hero', label: 'Hero' },
  { key: 'featured', label: 'Katalog unggulan' },
  { key: 'calculator', label: 'Kalkulator' },
  { key: 'testimonials', label: 'Testimoni' },
  { key: 'faq', label: 'FAQ' },
  { key: 'about', label: 'Tentang Codelora' },
  { key: 'customRequest', label: 'Custom request' },
  { key: 'b2b', label: 'Banner B2B' },
] satisfies Array<{ key: HomepagePreviewKey; label: string }>;

const tabs = [
  { key: 'homepage', label: 'Beranda', icon: House },
  { key: 'process', label: 'Alur Pengerjaan', icon: Workflow },
  { key: 'calculator', label: 'Kalkulator', icon: Calculator },
  { key: 'stats', label: 'Statistik & Teknologi', icon: ChartNoAxesColumn },
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { key: 'footer', label: 'Footer', icon: FileText },
] satisfies Array<{ key: TabKey; label: string; icon: typeof House }>;

const inputClass =
  'mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100';

const friendlyTokenLabels: Record<string, string> = {
  product_title: 'Nama Produk',
  demo_url: 'URL Demo',
  service_name: 'Nama Layanan',
  deadline: 'Deadline',
  estimated_price: 'Estimasi Harga',
};

function makeTemplatesFriendly(config: SiteContentConfig): SiteContentConfig {
  const next = structuredClone(config);
  for (const key of Object.keys(next.whatsappTemplates) as Array<
    keyof SiteContentConfig['whatsappTemplates']
  >) {
    next.whatsappTemplates[key] = next.whatsappTemplates[key].replace(
      /\{\{\s*([a-z0-9_]+)\s*\}\}/gi,
      (match, token: string) => (friendlyTokenLabels[token] ? `[${friendlyTokenLabels[token]}]` : match),
    );
  }
  return next;
}

function moveItem<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= items.length) return items;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  maxLength,
  type = 'text',
  min,
  help,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  maxLength?: number;
  type?: 'text' | 'number' | 'url';
  min?: number;
  help?: string;
}) {
  const control = multiline ? (
    <textarea
      rows={4}
      value={value}
      maxLength={maxLength}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      className={inputClass}
    />
  ) : (
    <input
      type={type}
      min={min}
      value={value}
      maxLength={maxLength}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      className={inputClass}
    />
  );

  return (
    <label className="block text-sm font-bold text-zinc-800">
      {label}
      {control}
      <span className="mt-1.5 flex justify-between gap-3 text-[11px] font-medium text-zinc-500">
        <span>{help}</span>
        {maxLength ? (
          <span>
            {String(value).length}/{maxLength}
          </span>
        ) : null}
      </span>
    </label>
  );
}

function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-black text-zinc-950">{title}</h2>
        {description ? <p className="mt-1 text-xs leading-relaxed text-zinc-500">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function PreviewScope({
  active,
  label,
  onActivate,
  children,
}: {
  active: boolean;
  label: string;
  onActivate: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      onPointerDown={onActivate}
      onInput={onActivate}
      className={`rounded-2xl transition ${active ? 'ring-2 ring-amber-300 ring-offset-2' : ''}`}
    >
      <div className="mb-2 flex justify-end">
        <button
          type="button"
          onClick={onActivate}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-black transition ${
            active
              ? 'bg-amber-100 text-amber-800'
              : 'border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50'
          }`}
        >
          <Eye className="h-3.5 w-3.5" /> {active ? 'Sedang dipreview' : `Preview ${label}`}
        </button>
      </div>
      {children}
    </div>
  );
}

function PreviewHeading({ section, inverse = false }: { section: SectionCopy; inverse?: boolean }) {
  return (
    <div>
      <p className="text-[9px] font-mono font-bold uppercase tracking-wide text-amber-700">
        {section.eyebrow}
      </p>
      <h3 className={`mt-2 text-xl font-black leading-tight ${inverse ? 'text-white' : 'text-zinc-950'}`}>
        {section.title}
      </h3>
      <p className={`mt-2 text-[11px] leading-relaxed ${inverse ? 'text-zinc-300' : 'text-zinc-600'}`}>
        {section.description}
      </p>
    </div>
  );
}

function HomepageSectionPreview({
  section,
  config,
}: {
  section: HomepagePreviewKey;
  config: SiteContentConfig;
}) {
  const shellClass = 'overflow-hidden rounded-2xl border border-zinc-200 bg-stone-100 p-5';

  if (section === 'hero') {
    return (
      <div className={shellClass}>
        <span className="text-[9px] font-mono font-bold text-amber-700">PREVIEW BERANDA</span>
        <h3 className="mt-3 text-2xl font-black leading-tight text-zinc-900">
          {config.hero.titlePrefix}{' '}
          <span className="underline decoration-amber-400">{config.hero.titleHighlight}</span>{' '}
          {config.hero.titleSuffix}
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-zinc-600">{config.hero.description}</p>
        <div className="mt-4 grid gap-2">
          {config.hero.benefits.map((benefit, index) => (
            <div key={index} className="rounded-lg border border-zinc-200 bg-white p-2.5">
              <p className="text-xs font-bold">{benefit.title}</p>
              <p className="text-[10px] text-zinc-500">{benefit.subtitle}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-amber-500 px-3 py-2 text-center text-xs font-black text-zinc-950">
          {config.hero.primaryCta}
        </div>
      </div>
    );
  }

  if (section === 'featured') {
    return (
      <div className={shellClass}>
        <PreviewHeading section={config.sections.featured} />
        <div className="mt-4 grid grid-cols-2 gap-2">
          {['Produk unggulan', 'Pilihan populer', 'Terbaru'].map((label, index) => (
            <div
              key={label}
              className={`rounded-xl border border-zinc-200 bg-white p-3 ${index === 2 ? 'col-span-2' : ''}`}
            >
              <div className="h-10 rounded-md bg-zinc-200" />
              <p className="mt-2 text-[10px] font-black text-zinc-800">{label}</p>
              <p className="mt-1 text-[9px] text-amber-700">Lihat detail →</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'calculator') {
    return (
      <div className={shellClass}>
        <PreviewHeading section={config.sections.calculator} />
        <div className="mt-4 rounded-xl bg-zinc-950 p-4 text-white">
          <p className="text-[10px] font-black">Hitung estimasi proyek</p>
          <div className="mt-3 space-y-2">
            <div className="rounded-md border border-zinc-700 px-2 py-2 text-[9px] text-zinc-400">
              Pilih layanan
            </div>
            <div className="rounded-md border border-zinc-700 px-2 py-2 text-[9px] text-zinc-400">
              Pilih deadline
            </div>
          </div>
          <p className="mt-3 text-sm font-black text-amber-400">{formatRupiah(0)}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {config.sections.calculator.highlights.map((highlight, index) => (
            <span key={index} className="rounded-full bg-white px-2 py-1 text-[9px] text-zinc-600">
              ✓ {highlight}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'testimonials') {
    return (
      <div className={shellClass}>
        <PreviewHeading section={config.sections.testimonials} />
        <div className="mt-4 grid gap-2">
          {['Pelayanan cepat dan hasilnya sesuai brief.', 'Revisi dibantu sampai tugas siap digunakan.'].map(
            (quote, index) => (
              <div key={quote} className="rounded-xl border border-zinc-200 bg-white p-3">
                <p className="text-[10px] text-amber-500">★★★★★</p>
                <p className="mt-1 text-[10px] leading-relaxed text-zinc-700">“{quote}”</p>
                <p className="mt-2 text-[9px] font-bold text-zinc-500">Contoh testimoni {index + 1}</p>
              </div>
            ),
          )}
        </div>
      </div>
    );
  }

  if (section === 'faq') {
    return (
      <div className={shellClass}>
        <PreviewHeading section={config.sections.faq} />
        <div className="mt-4 space-y-2">
          {['Bagaimana cara memesan?', 'Apakah bisa revisi?', 'Berapa lama pengerjaan?'].map((question) => (
            <div
              key={question}
              className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-3 text-[10px] font-bold"
            >
              {question} <Plus className="h-3.5 w-3.5 text-zinc-400" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'about') {
    return (
      <div className={shellClass}>
        <PreviewHeading section={config.sections.about} />
        <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-4">
          {config.sections.about.paragraphs.slice(0, 2).map((paragraph, index) => (
            <p key={index} className="mb-2 text-[10px] leading-relaxed text-zinc-600 last:mb-0">
              {paragraph}
            </p>
          ))}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {config.sections.about.highlights.slice(0, 4).map((highlight, index) => (
              <span key={index} className="rounded-full bg-amber-50 px-2 py-1 text-[9px] text-amber-800">
                {highlight}
              </span>
            ))}
          </div>
        </div>
        <blockquote className="mt-3 border-l-2 border-amber-400 pl-3 text-[10px] italic text-zinc-600">
          {config.sections.about.quote}
        </blockquote>
      </div>
    );
  }

  if (section === 'customRequest') {
    return (
      <div className="overflow-hidden rounded-2xl bg-zinc-950 p-5 text-white">
        <PreviewHeading section={config.sections.customRequest} inverse />
        <div className="mt-4 flex flex-wrap gap-1.5">
          {config.sections.customRequest.highlights.map((highlight, index) => (
            <span
              key={index}
              className="rounded-full border border-zinc-700 px-2 py-1 text-[9px] text-zinc-300"
            >
              ✓ {highlight}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-white p-3 text-zinc-900">
          <p className="text-xs font-black">{config.sections.customRequest.ctaTitle}</p>
          <p className="mt-1 text-[9px] text-zinc-500">{config.sections.customRequest.ctaDescription}</p>
          <div className="mt-3 rounded-md bg-amber-500 px-2 py-2 text-center text-[10px] font-black">
            {config.sections.customRequest.ctaLabel}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-zinc-950 p-5 text-white">
      <PreviewHeading section={config.sections.b2b} inverse />
      <div className="mt-4 inline-flex rounded-lg bg-amber-500 px-4 py-2 text-[10px] font-black text-zinc-950">
        {config.sections.b2b.ctaLabel}
      </div>
    </div>
  );
}

function HomepagePreviewControls({
  value,
  onChange,
  onShowAll,
}: {
  value: HomepagePreviewKey;
  onChange: (value: HomepagePreviewKey) => void;
  onShowAll: () => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-1">
      <label className="text-[11px] font-black text-zinc-600">
        Bagian yang dilihat
        <span className="relative mt-1.5 block">
          <select
            value={value}
            onChange={(event) => onChange(event.target.value as HomepagePreviewKey)}
            className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-2.5 pr-9 text-xs font-bold text-zinc-900 outline-none focus:border-amber-400"
          >
            {homepagePreviewOptions.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        </span>
      </label>
      <button
        type="button"
        onClick={onShowAll}
        className="self-end rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-black text-zinc-700 hover:bg-zinc-50"
      >
        Preview semua section
      </button>
    </div>
  );
}

function ListActions({
  index,
  length,
  onMove,
  onRemove,
}: {
  index: number;
  length: number;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        className="rounded-lg border border-zinc-200 p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-30"
        aria-label="Naikkan urutan"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        disabled={index === length - 1}
        onClick={() => onMove(1)}
        className="rounded-lg border border-zinc-200 p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-30"
        aria-label="Turunkan urutan"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
        aria-label="Hapus"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-black text-amber-800 hover:bg-amber-100"
    >
      <Plus className="h-4 w-4" /> {label}
    </button>
  );
}

function SectionCopyEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: SectionCopy;
  onChange: (patch: Partial<SectionCopy>) => void;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-stone-50 p-4">
      <h3 className="font-black text-zinc-900">{label}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Label kecil"
          value={value.eyebrow}
          maxLength={60}
          onChange={(eyebrow) => onChange({ eyebrow })}
        />
        <Field label="Judul" value={value.title} maxLength={120} onChange={(title) => onChange({ title })} />
        <div className="sm:col-span-2">
          <Field
            label="Deskripsi"
            value={value.description}
            multiline
            maxLength={300}
            onChange={(description) => onChange({ description })}
          />
        </div>
      </div>
    </div>
  );
}

function SimpleStringList({
  title,
  items,
  placeholder,
  onChange,
  maxItems = 8,
}: {
  title: string;
  items: string[];
  placeholder: string;
  onChange: (items: string[]) => void;
  maxItems?: number;
}) {
  const remove = (index: number) => {
    if (!window.confirm('Hapus item ini?')) return;
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-black text-zinc-800">{title}</h3>
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2 rounded-xl border border-zinc-200 bg-stone-50 p-3">
          <input
            value={item}
            maxLength={120}
            placeholder={placeholder}
            onChange={(event) =>
              onChange(
                items.map((current, itemIndex) => (itemIndex === index ? event.target.value : current)),
              )
            }
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber-400"
          />
          <ListActions
            index={index}
            length={items.length}
            onMove={(direction) => onChange(moveItem(items, index, direction))}
            onRemove={() => remove(index)}
          />
        </div>
      ))}
      {items.length < maxItems ? (
        <AddButton label={`Tambah ${title.toLowerCase()}`} onClick={() => onChange([...items, ''])} />
      ) : null}
    </div>
  );
}

function adjustmentType(multiplier: number): 'increase' | 'none' | 'decrease' {
  if (multiplier > 1) return 'increase';
  if (multiplier < 1) return 'decrease';
  return 'none';
}

function adjustmentPercent(multiplier: number) {
  return Math.round(Math.abs(multiplier - 1) * 100);
}

function multiplierFrom(type: 'increase' | 'none' | 'decrease', percent: number) {
  if (type === 'increase') return 1 + percent / 100;
  if (type === 'decrease') return Math.max(0, 1 - percent / 100);
  return 1;
}

export default function SiteContentForm() {
  const { snapshot, saveSettings, notify } = useAdminData();
  const settings = snapshot!.settings;
  const products = snapshot!.products.filter((product) => product.status !== 'archived');
  const [activeTab, setActiveTab] = useState<TabKey>('homepage');
  const [config, setConfig] = useState<SiteContentConfig>(() =>
    makeTemplatesFriendly(settings.contentConfig),
  );
  const [pending, setPending] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [homepagePreview, setHomepagePreview] = useState<HomepagePreviewKey>('hero');
  const [showAllHomepagePreview, setShowAllHomepagePreview] = useState(false);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    if (!showAllHomepagePreview) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowAllHomepagePreview(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [showAllHomepagePreview]);

  const update = (mutate: (draft: SiteContentConfig) => void) => {
    setConfig((current) => {
      const next = structuredClone(current);
      mutate(next);
      return next;
    });
    setDirty(true);
  };

  const removeWithConfirmation = (message: string, remove: () => void) => {
    if (!window.confirm(message)) return;
    remove();
  };

  const validationError = useMemo(() => {
    if (!config.hero.titleHighlight.trim()) return 'Teks sorotan pada Hero wajib diisi.';
    if (
      !config.productProcesses.akademik.length ||
      !config.productProcesses.kreatif_lainnya.length ||
      !config.productProcesses.layanan_umum.length
    )
      return 'Setiap kategori produk harus memiliki minimal satu langkah pengerjaan.';
    if (
      config.productProcesses.akademik.some((step) => !step.title.trim() || !step.description.trim()) ||
      config.productProcesses.kreatif_lainnya.some(
        (step) => !step.title.trim() || !step.description.trim(),
      ) ||
      config.productProcesses.layanan_umum.some((step) => !step.title.trim() || !step.description.trim())
    )
      return 'Judul dan deskripsi setiap langkah pengerjaan wajib diisi.';
    if (!config.calculator.services.length || !config.calculator.deadlines.length)
      return 'Kalkulator harus memiliki minimal satu layanan dan satu pilihan deadline.';
    if (config.calculator.services.some((service) => !service.name.trim() || service.basePrice < 0))
      return 'Nama layanan kalkulator wajib diisi dan harga tidak boleh negatif.';
    if (config.calculator.deadlines.some((deadline) => !deadline.label.trim() || deadline.multiplier < 0))
      return 'Nama deadline wajib diisi dan penyesuaian harga tidak valid.';
    const links = [...config.footer.primaryLinks, ...config.footer.creativeLinks];
    if (links.some((link) => !link.label.trim() || !/^(\/|https?:\/\/)/i.test(link.href)))
      return 'Link Footer harus memiliki label dan URL internal (/...) atau URL http(s).';
    return '';
  }, [config]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (validationError) {
      notify(validationError, 'error');
      return;
    }
    setPending(true);
    try {
      const saved = await saveSettings({ ...settings, contentConfig: config });
      if (saved) setDirty(false);
    } finally {
      setPending(false);
    }
  };

  const resetDefaults = () => {
    if (
      !window.confirm(
        'Kembalikan seluruh Konten Situs ke nilai default? Perubahan belum disimpan sampai tombol Simpan diklik.',
      )
    )
      return;
    setConfig(structuredClone(DEFAULT_SITE_CONTENT_CONFIG));
    setDirty(true);
    notify('Nilai default dimuat. Klik Simpan Konten untuk menerapkannya.', 'info');
  };

  const updateSection = <K extends keyof SiteContentConfig['sections']>(
    key: K,
    patch: Partial<SiteContentConfig['sections'][K]>,
  ) => update((draft) => Object.assign(draft.sections[key], patch));

  const renderHomepage = () => (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <details className="rounded-2xl border border-zinc-200 bg-white shadow-sm xl:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-black text-zinc-900">
            <span className="inline-flex items-center gap-2">
              <Eye className="h-4 w-4 text-amber-600" /> Preview:{' '}
              {homepagePreviewOptions.find((option) => option.key === homepagePreview)?.label}
            </span>
            <ChevronDown className="h-4 w-4 text-zinc-400" />
          </summary>
          <div className="space-y-4 border-t border-zinc-100 p-4">
            <HomepagePreviewControls
              value={homepagePreview}
              onChange={setHomepagePreview}
              onShowAll={() => setShowAllHomepagePreview(true)}
            />
            <HomepageSectionPreview section={homepagePreview} config={config} />
          </div>
        </details>

        <PreviewScope
          active={homepagePreview === 'hero'}
          label="Hero"
          onActivate={() => setHomepagePreview('hero')}
        >
          <Panel title="Hero" description="Pesan utama yang pertama kali dilihat pengunjung.">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field
                label="Awal judul"
                value={config.hero.titlePrefix}
                maxLength={40}
                onChange={(value) =>
                  update((draft) => {
                    draft.hero.titlePrefix = value;
                  })
                }
              />
              <Field
                label="Teks yang disorot"
                value={config.hero.titleHighlight}
                maxLength={60}
                onChange={(value) =>
                  update((draft) => {
                    draft.hero.titleHighlight = value;
                  })
                }
              />
              <Field
                label="Akhir judul"
                value={config.hero.titleSuffix}
                maxLength={80}
                onChange={(value) =>
                  update((draft) => {
                    draft.hero.titleSuffix = value;
                  })
                }
              />
              <div className="sm:col-span-3">
                <Field
                  label="Deskripsi"
                  value={config.hero.description}
                  multiline
                  maxLength={350}
                  onChange={(value) =>
                    update((draft) => {
                      draft.hero.description = value;
                    })
                  }
                />
              </div>
              <Field
                label="Tombol WhatsApp"
                value={config.hero.primaryCta}
                maxLength={40}
                onChange={(value) =>
                  update((draft) => {
                    draft.hero.primaryCta = value;
                  })
                }
              />
              <Field
                label="Tombol katalog"
                value={config.hero.secondaryCta}
                maxLength={40}
                onChange={(value) =>
                  update((draft) => {
                    draft.hero.secondaryCta = value;
                  })
                }
              />
              <div className="sm:col-span-3">
                <Field
                  label="Catatan di bawah tombol"
                  value={config.hero.secondaryNote}
                  maxLength={180}
                  onChange={(value) =>
                    update((draft) => {
                      draft.hero.secondaryNote = value;
                    })
                  }
                />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-black text-zinc-800">Keunggulan Hero</h3>
              {config.hero.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="grid gap-3 rounded-xl border border-zinc-200 bg-stone-50 p-4 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <Field
                    label={`Keunggulan ${index + 1}`}
                    value={benefit.title}
                    maxLength={50}
                    onChange={(value) =>
                      update((draft) => {
                        draft.hero.benefits[index].title = value;
                      })
                    }
                  />
                  <Field
                    label="Keterangan"
                    value={benefit.subtitle}
                    maxLength={60}
                    onChange={(value) =>
                      update((draft) => {
                        draft.hero.benefits[index].subtitle = value;
                      })
                    }
                  />
                  <div className="self-end pb-0.5">
                    <ListActions
                      index={index}
                      length={config.hero.benefits.length}
                      onMove={(direction) =>
                        update((draft) => {
                          draft.hero.benefits = moveItem(draft.hero.benefits, index, direction);
                        })
                      }
                      onRemove={() =>
                        removeWithConfirmation('Hapus keunggulan ini?', () =>
                          update((draft) => {
                            draft.hero.benefits.splice(index, 1);
                          }),
                        )
                      }
                    />
                  </div>
                </div>
              ))}
              {config.hero.benefits.length < 5 ? (
                <AddButton
                  label="Tambah keunggulan"
                  onClick={() =>
                    update((draft) => {
                      draft.hero.benefits.push({ title: 'Keunggulan baru', subtitle: 'Keterangan singkat' });
                    })
                  }
                />
              ) : null}
            </div>
          </Panel>
        </PreviewScope>

        <Panel
          title="Judul bagian homepage"
          description="Setiap bagian memiliki label kecil, judul, dan deskripsi."
        >
          <div className="space-y-4">
            {(
              [
                ['featured', 'Katalog unggulan'],
                ['calculator', 'Kalkulator'],
                ['testimonials', 'Testimoni'],
                ['faq', 'FAQ'],
                ['catalog', 'Katalog semua produk'],
              ] as const
            ).map(([key, label]) => {
              const editor = (
                <SectionCopyEditor
                  label={label}
                  value={config.sections[key]}
                  onChange={(patch) => updateSection(key, patch)}
                />
              );
              if (key === 'catalog') return <div key={key}>{editor}</div>;
              return (
                <PreviewScope
                  key={key}
                  active={homepagePreview === key}
                  label={label}
                  onActivate={() => setHomepagePreview(key)}
                >
                  {editor}
                </PreviewScope>
              );
            })}
          </div>
          <PreviewScope
            active={homepagePreview === 'calculator'}
            label="Kalkulator"
            onActivate={() => setHomepagePreview('calculator')}
          >
            <SimpleStringList
              title="Sorotan kalkulator"
              items={config.sections.calculator.highlights}
              placeholder="Contoh: Tanpa biaya tersembunyi"
              onChange={(items) =>
                update((draft) => {
                  draft.sections.calculator.highlights = items;
                })
              }
              maxItems={6}
            />
          </PreviewScope>
        </Panel>

        <PreviewScope
          active={homepagePreview === 'about'}
          label="Tentang Codelora"
          onActivate={() => setHomepagePreview('about')}
        >
          <Panel title="Tentang Codelora">
            <SectionCopyEditor
              label="Judul bagian Tentang"
              value={config.sections.about}
              onChange={(patch) => updateSection('about', patch)}
            />
            <SimpleStringList
              title="Paragraf"
              items={config.sections.about.paragraphs}
              placeholder="Tulis satu paragraf"
              onChange={(items) =>
                update((draft) => {
                  draft.sections.about.paragraphs = items;
                })
              }
              maxItems={4}
            />
            <SimpleStringList
              title="Sorotan"
              items={config.sections.about.highlights}
              placeholder="Contoh: Teknologi modern"
              onChange={(items) =>
                update((draft) => {
                  draft.sections.about.highlights = items;
                })
              }
            />
            <Field
              label="Kutipan pada kartu statistik"
              value={config.sections.about.quote}
              maxLength={180}
              onChange={(value) =>
                update((draft) => {
                  draft.sections.about.quote = value;
                })
              }
            />
          </Panel>
        </PreviewScope>

        <Panel title="Custom request dan B2B">
          <PreviewScope
            active={homepagePreview === 'customRequest'}
            label="Custom request"
            onActivate={() => setHomepagePreview('customRequest')}
          >
            <div className="space-y-5">
              <SectionCopyEditor
                label="Custom request"
                value={config.sections.customRequest}
                onChange={(patch) => updateSection('customRequest', patch)}
              />
              <SimpleStringList
                title="Keunggulan custom request"
                items={config.sections.customRequest.highlights}
                placeholder="Contoh: Custom desain & animasi"
                onChange={(items) =>
                  update((draft) => {
                    draft.sections.customRequest.highlights = items;
                  })
                }
              />
              <div className="grid gap-4 sm:grid-cols-3">
                <Field
                  label="Judul kartu CTA"
                  value={config.sections.customRequest.ctaTitle}
                  maxLength={60}
                  onChange={(value) =>
                    update((draft) => {
                      draft.sections.customRequest.ctaTitle = value;
                    })
                  }
                />
                <Field
                  label="Keterangan CTA"
                  value={config.sections.customRequest.ctaDescription}
                  maxLength={120}
                  onChange={(value) =>
                    update((draft) => {
                      draft.sections.customRequest.ctaDescription = value;
                    })
                  }
                />
                <Field
                  label="Label tombol CTA"
                  value={config.sections.customRequest.ctaLabel}
                  maxLength={40}
                  onChange={(value) =>
                    update((draft) => {
                      draft.sections.customRequest.ctaLabel = value;
                    })
                  }
                />
              </div>
            </div>
          </PreviewScope>
          <PreviewScope
            active={homepagePreview === 'b2b'}
            label="Banner B2B"
            onActivate={() => setHomepagePreview('b2b')}
          >
            <div className="space-y-5">
              <SectionCopyEditor
                label="Banner B2B"
                value={config.sections.b2b}
                onChange={(patch) => updateSection('b2b', patch)}
              />
              <Field
                label="Label tombol B2B"
                value={config.sections.b2b.ctaLabel}
                maxLength={50}
                onChange={(value) =>
                  update((draft) => {
                    draft.sections.b2b.ctaLabel = value;
                  })
                }
              />
            </div>
          </PreviewScope>
        </Panel>
      </div>

      <aside className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
        <Panel
          title="Preview Beranda"
          description="Berpindah otomatis saat Anda mengedit sebuah bagian. Bisa juga dipilih manual."
        >
          <HomepagePreviewControls
            value={homepagePreview}
            onChange={setHomepagePreview}
            onShowAll={() => setShowAllHomepagePreview(true)}
          />
          <HomepageSectionPreview section={homepagePreview} config={config} />
        </Panel>
      </aside>
    </div>
  );

  const renderProcessEditor = ({ category, title }: { category: ProductCategory; title: string }) => {
    const steps = config.productProcesses[category];
    return (
      <Panel title={title} description="Langkah ditampilkan sesuai urutan pada halaman detail produk.">
        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="rounded-xl border border-zinc-200 bg-stone-50 p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-black text-amber-800">
                  Langkah {index + 1}
                </span>
                <ListActions
                  index={index}
                  length={steps.length}
                  onMove={(direction) =>
                    update((draft) => {
                      draft.productProcesses[category] = moveItem(
                        draft.productProcesses[category],
                        index,
                        direction,
                      );
                    })
                  }
                  onRemove={() =>
                    removeWithConfirmation(`Hapus langkah ${index + 1}?`, () =>
                      update((draft) => {
                        draft.productProcesses[category].splice(index, 1);
                      }),
                    )
                  }
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Judul langkah"
                  value={step.title}
                  maxLength={60}
                  onChange={(value) =>
                    update((draft) => {
                      draft.productProcesses[category][index].title = value;
                    })
                  }
                />
                <Field
                  label="Deskripsi"
                  value={step.description}
                  multiline
                  maxLength={240}
                  onChange={(value) =>
                    update((draft) => {
                      draft.productProcesses[category][index].description = value;
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
        {steps.length < 6 ? (
          <AddButton
            label="Tambah langkah"
            onClick={() =>
              update((draft) => {
                draft.productProcesses[category].push({
                  title: 'Langkah baru',
                  description: 'Jelaskan proses pada langkah ini.',
                });
              })
            }
          />
        ) : null}
      </Panel>
    );
  };

  const renderProcess = () => (
    <div className="grid gap-6 xl:grid-cols-2">
      {renderProcessEditor({ category: 'akademik', title: 'Produk Akademik' })}
      {renderProcessEditor({ category: 'kreatif_lainnya', title: 'Produk Kreatif' })}
      {renderProcessEditor({ category: 'layanan_umum', title: 'Layanan Umum' })}
    </div>
  );

  const updateDeadlineAdjustment = (index: number, type: 'increase' | 'none' | 'decrease', percent: number) =>
    update((draft) => {
      draft.calculator.deadlines[index].multiplier = multiplierFrom(
        type,
        Math.min(100, Math.max(0, percent)),
      );
    });

  const renderCalculator = () => (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <Panel
          title="Layanan Kalkulator"
          description="Hubungkan ke produk agar nama dan harga selalu mengikuti data produk. Pilih “Layanan khusus” untuk memasukkan harga manual."
        >
          <div className="space-y-4">
            {config.calculator.services.map((service, index) => (
              <div key={service.id} className="rounded-xl border border-zinc-200 bg-stone-50 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-black">Layanan {index + 1}</span>
                  <ListActions
                    index={index}
                    length={config.calculator.services.length}
                    onMove={(direction) =>
                      update((draft) => {
                        draft.calculator.services = moveItem(draft.calculator.services, index, direction);
                      })
                    }
                    onRemove={() =>
                      removeWithConfirmation('Hapus layanan kalkulator ini?', () =>
                        update((draft) => {
                          draft.calculator.services.splice(index, 1);
                        }),
                      )
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-bold text-zinc-800 sm:col-span-2">
                    Hubungkan ke produk (opsional)
                    <select
                      value={service.productId ?? ''}
                      onChange={(event) =>
                        update((draft) => {
                          const product = products.find((item) => item.id === event.target.value);
                          draft.calculator.services[index].productId = product?.id;
                          if (product) {
                            draft.calculator.services[index].name = product.judul;
                            draft.calculator.services[index].basePrice = product.harga_number;
                          }
                        })
                      }
                      className={inputClass}
                    >
                      <option value="">Layanan khusus / harga manual</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.judul}
                        </option>
                      ))}
                    </select>
                    <span className="mt-1.5 block text-[11px] font-medium text-zinc-500">
                      Pengunjung akan melihat nama dan harga terbaru dari produk yang dipilih.
                    </span>
                  </label>
                  <Field
                    label="Nama yang ditampilkan"
                    value={service.name}
                    maxLength={100}
                    onChange={(value) =>
                      update((draft) => {
                        draft.calculator.services[index].name = value;
                      })
                    }
                  />
                  <Field
                    label="Harga dasar"
                    type="number"
                    min={0}
                    value={service.basePrice}
                    onChange={(value) =>
                      update((draft) => {
                        draft.calculator.services[index].basePrice = Math.max(0, Number(value));
                      })
                    }
                    help={formatRupiah(service.basePrice)}
                  />
                </div>
              </div>
            ))}
          </div>
          {config.calculator.services.length < 12 ? (
            <AddButton
              label="Tambah layanan"
              onClick={() =>
                update((draft) => {
                  draft.calculator.services.push({
                    id: crypto.randomUUID(),
                    name: 'Layanan baru',
                    basePrice: 0,
                  });
                })
              }
            />
          ) : null}
        </Panel>

        <Panel
          title="Pilihan Deadline"
          description="Gunakan persentase yang mudah dipahami; sistem menghitung harga otomatis."
        >
          <div className="space-y-4">
            {config.calculator.deadlines.map((deadline, index) => {
              const type = adjustmentType(deadline.multiplier);
              const percent = adjustmentPercent(deadline.multiplier);
              return (
                <div key={deadline.id} className="rounded-xl border border-zinc-200 bg-stone-50 p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-black">Deadline {index + 1}</span>
                    <ListActions
                      index={index}
                      length={config.calculator.deadlines.length}
                      onMove={(direction) =>
                        update((draft) => {
                          draft.calculator.deadlines = moveItem(draft.calculator.deadlines, index, direction);
                        })
                      }
                      onRemove={() =>
                        removeWithConfirmation('Hapus pilihan deadline ini?', () =>
                          update((draft) => {
                            draft.calculator.deadlines.splice(index, 1);
                          }),
                        )
                      }
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field
                      label="Nama deadline"
                      value={deadline.label}
                      maxLength={60}
                      onChange={(value) =>
                        update((draft) => {
                          draft.calculator.deadlines[index].label = value;
                        })
                      }
                    />
                    <label className="text-sm font-bold text-zinc-800">
                      Penyesuaian harga
                      <select
                        value={type}
                        onChange={(event) =>
                          updateDeadlineAdjustment(index, event.target.value as typeof type, percent || 10)
                        }
                        className={inputClass}
                      >
                        <option value="none">Harga normal</option>
                        <option value="increase">Tambah harga</option>
                        <option value="decrease">Kurangi harga</option>
                      </select>
                    </label>
                    <Field
                      label="Persentase"
                      type="number"
                      min={0}
                      value={type === 'none' ? 0 : percent}
                      onChange={(value) => updateDeadlineAdjustment(index, type, Number(value))}
                      help={
                        type === 'none'
                          ? 'Tidak ada perubahan harga'
                          : `${type === 'increase' ? '+' : '-'}${percent}% dari harga dasar`
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {config.calculator.deadlines.length < 6 ? (
            <AddButton
              label="Tambah deadline"
              onClick={() =>
                update((draft) => {
                  draft.calculator.deadlines.push({
                    id: crypto.randomUUID(),
                    label: 'Deadline baru',
                    multiplier: 1,
                  });
                })
              }
            />
          ) : null}
        </Panel>

        <Panel title="Add-on dan Keterangan">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Nama add-on"
              value={config.calculator.addonLabel}
              maxLength={100}
              onChange={(value) =>
                update((draft) => {
                  draft.calculator.addonLabel = value;
                })
              }
            />
            <Field
              label="Harga add-on"
              type="number"
              min={0}
              value={config.calculator.addonPrice}
              onChange={(value) =>
                update((draft) => {
                  draft.calculator.addonPrice = Math.max(0, Number(value));
                })
              }
              help={formatRupiah(config.calculator.addonPrice)}
            />
            <Field
              label="Label negosiasi"
              value={config.calculator.negotiableLabel}
              maxLength={50}
              onChange={(value) =>
                update((draft) => {
                  draft.calculator.negotiableLabel = value;
                })
              }
            />
            <Field
              label="Catatan estimasi"
              value={config.calculator.disclaimer}
              maxLength={180}
              onChange={(value) =>
                update((draft) => {
                  draft.calculator.disclaimer = value;
                })
              }
            />
          </div>
        </Panel>
      </div>

      <aside className="xl:sticky xl:top-24 xl:self-start">
        <Panel title="Preview Kalkulator">
          <div className="rounded-2xl bg-zinc-950 p-5 text-white">
            <p className="text-xs font-mono text-zinc-400">Layanan pertama</p>
            <h3 className="mt-1 font-bold">{config.calculator.services[0]?.name ?? 'Belum ada layanan'}</h3>
            <p className="mt-4 text-2xl font-black text-amber-400">
              {formatRupiah(config.calculator.services[0]?.basePrice ?? 0)}
            </p>
            <div className="mt-4 space-y-2">
              {config.calculator.deadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex justify-between rounded-lg border border-zinc-800 p-2 text-xs"
                >
                  <span>{deadline.label}</span>
                  <span className="text-amber-300">
                    {adjustmentType(deadline.multiplier) === 'none'
                      ? 'Normal'
                      : `${adjustmentType(deadline.multiplier) === 'increase' ? '+' : '-'}${adjustmentPercent(deadline.multiplier)}%`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </aside>
    </div>
  );

  const renderStats = () => (
    <div className="grid gap-6 xl:grid-cols-2">
      <Panel
        title="Statistik"
        description="Gunakan angka yang dapat dipertanggungjawabkan dan perbarui secara berkala."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {config.stats.map((stat, index) => (
            <div key={index} className="rounded-xl border border-zinc-200 bg-stone-50 p-4">
              <div className="mb-3 flex justify-end">
                <ListActions
                  index={index}
                  length={config.stats.length}
                  onMove={(direction) =>
                    update((draft) => {
                      draft.stats = moveItem(draft.stats, index, direction);
                    })
                  }
                  onRemove={() =>
                    removeWithConfirmation('Hapus statistik ini?', () =>
                      update((draft) => {
                        draft.stats.splice(index, 1);
                      }),
                    )
                  }
                />
              </div>
              <Field
                label="Nilai"
                value={stat.value}
                maxLength={20}
                onChange={(value) =>
                  update((draft) => {
                    draft.stats[index].value = value;
                  })
                }
              />
              <Field
                label="Label"
                value={stat.label}
                maxLength={60}
                onChange={(value) =>
                  update((draft) => {
                    draft.stats[index].label = value;
                  })
                }
              />
              <div className="mt-4 rounded-xl bg-zinc-950 p-4">
                <p className="text-2xl font-black text-amber-400">{stat.value}</p>
                <p className="text-xs text-zinc-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
        {config.stats.length < 6 ? (
          <AddButton
            label="Tambah statistik"
            onClick={() =>
              update((draft) => {
                draft.stats.push({ value: '0', label: 'Statistik baru' });
              })
            }
          />
        ) : null}
      </Panel>

      <Panel title="Teknologi" description="Daftar teknologi yang berjalan pada marquee homepage.">
        <div className="space-y-3">
          {config.techStacks.map((tech, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-zinc-200 bg-stone-50 p-4 sm:grid-cols-[1fr_1fr_auto]"
            >
              <Field
                label="Nama teknologi"
                value={tech.name}
                maxLength={50}
                onChange={(value) =>
                  update((draft) => {
                    draft.techStacks[index].name = value;
                  })
                }
              />
              <Field
                label="Kategori"
                value={tech.category}
                maxLength={40}
                onChange={(value) =>
                  update((draft) => {
                    draft.techStacks[index].category = value;
                  })
                }
              />
              <div className="self-end pb-0.5">
                <ListActions
                  index={index}
                  length={config.techStacks.length}
                  onMove={(direction) =>
                    update((draft) => {
                      draft.techStacks = moveItem(draft.techStacks, index, direction);
                    })
                  }
                  onRemove={() =>
                    removeWithConfirmation('Hapus teknologi ini?', () =>
                      update((draft) => {
                        draft.techStacks.splice(index, 1);
                      }),
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
        {config.techStacks.length < 16 ? (
          <AddButton
            label="Tambah teknologi"
            onClick={() =>
              update((draft) => {
                draft.techStacks.push({ name: 'Teknologi baru', category: 'Kategori' });
              })
            }
          />
        ) : null}
      </Panel>
    </div>
  );

  const templateMeta: Array<{
    key: keyof SiteContentConfig['whatsappTemplates'];
    label: string;
    variables: Array<{ key: string; label: string }>;
  }> = [
    { key: 'general', label: 'Konsultasi umum', variables: [] },
    {
      key: 'product',
      label: 'Pertanyaan produk',
      variables: [{ key: 'product_title', label: 'Nama Produk' }],
    },
    {
      key: 'liveDemo',
      label: 'Dari live demo',
      variables: [
        { key: 'product_title', label: 'Nama Produk' },
        { key: 'demo_url', label: 'URL Demo' },
      ],
    },
    { key: 'customRequest', label: 'Custom request', variables: [] },
    {
      key: 'calculator',
      label: 'Dari kalkulator',
      variables: [
        { key: 'service_name', label: 'Nama Layanan' },
        { key: 'deadline', label: 'Deadline' },
        { key: 'estimated_price', label: 'Estimasi Harga' },
      ],
    },
    { key: 'b2b', label: 'Konsultasi B2B', variables: [] },
  ];

  const renderWhatsApp = () => (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <Panel
        title="Template Pesan WhatsApp"
        description="Klik tombol variabel untuk menyisipkan informasi otomatis. Admin tidak perlu menulis kode variabel."
      >
        <div className="space-y-5">
          {templateMeta.map(({ key, label, variables }) => (
            <div key={key} className="rounded-xl border border-zinc-200 bg-stone-50 p-4">
              <Field
                label={label}
                value={config.whatsappTemplates[key]}
                multiline
                maxLength={500}
                onChange={(value) =>
                  update((draft) => {
                    draft.whatsappTemplates[key] = value;
                  })
                }
              />
              {variables.length ? (
                <div className="mt-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-zinc-500">
                    Sisipkan informasi otomatis
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {variables.map((variable) => (
                      <button
                        key={variable.key}
                        type="button"
                        onClick={() =>
                          update((draft) => {
                            const current = draft.whatsappTemplates[key];
                            draft.whatsappTemplates[key] =
                              `${current}${current.endsWith(' ') ? '' : ' '}[${variable.label}]`;
                          })
                        }
                        className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700"
                      >
                        + {variable.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Panel>
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <Panel title="Preview Pesan">
          <div className="rounded-2xl bg-[#e9f5e9] p-4">
            <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-[#d9fdd3] p-3 text-sm leading-relaxed text-zinc-800 shadow-sm">
              {renderMessageTemplate(config.whatsappTemplates.product, { product_title: 'Website Contoh' })}
            </div>
            <p className="mt-2 text-right text-[10px] text-zinc-500">Preview template produk</p>
          </div>
        </Panel>
      </aside>
    </div>
  );

  const renderLinkEditor = ({
    title,
    links,
    onChange,
  }: {
    title: string;
    links: ContentLink[];
    onChange: (links: ContentLink[]) => void;
  }) => (
    <div className="space-y-3">
      <h3 className="text-sm font-black text-zinc-800">{title}</h3>
      {links.map((link, index) => (
        <div
          key={index}
          className="grid gap-3 rounded-xl border border-zinc-200 bg-stone-50 p-4 sm:grid-cols-[1fr_1fr_auto]"
        >
          <Field
            label="Label link"
            value={link.label}
            maxLength={60}
            onChange={(value) =>
              onChange(
                links.map((item, itemIndex) => (itemIndex === index ? { ...item, label: value } : item)),
              )
            }
          />
          <Field
            label="Tujuan"
            value={link.href}
            maxLength={200}
            onChange={(value) =>
              onChange(
                links.map((item, itemIndex) => (itemIndex === index ? { ...item, href: value } : item)),
              )
            }
            help="Contoh: /produk atau https://..."
          />
          <div className="self-end pb-0.5">
            <ListActions
              index={index}
              length={links.length}
              onMove={(direction) => onChange(moveItem(links, index, direction))}
              onRemove={() =>
                removeWithConfirmation('Hapus link Footer ini?', () =>
                  onChange(links.filter((_, itemIndex) => itemIndex !== index)),
                )
              }
            />
          </div>
        </div>
      ))}
      {links.length < 8 ? (
        <AddButton
          label="Tambah link"
          onClick={() => onChange([...links, { label: 'Link baru', href: '/produk' }])}
        />
      ) : null}
    </div>
  );

  const renderFooter = () => (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <Panel title="Teks Footer">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Status layanan"
              value={config.footer.statusText}
              maxLength={80}
              onChange={(value) =>
                update((draft) => {
                  draft.footer.statusText = value;
                })
              }
            />
            <Field
              label="Label tombol WhatsApp"
              value={config.footer.contactCta}
              maxLength={40}
              onChange={(value) =>
                update((draft) => {
                  draft.footer.contactCta = value;
                })
              }
            />
            <div className="sm:col-span-2">
              <Field
                label="Teks kontak"
                value={config.footer.contactText}
                multiline
                maxLength={240}
                onChange={(value) =>
                  update((draft) => {
                    draft.footer.contactText = value;
                  })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <Field
                label="Teks setelah copyright"
                value={config.footer.copyrightSuffix}
                maxLength={120}
                onChange={(value) =>
                  update((draft) => {
                    draft.footer.copyrightSuffix = value;
                  })
                }
              />
            </div>
          </div>
          <SimpleStringList
            title="Sorotan Footer"
            items={config.footer.highlights}
            placeholder="Contoh: Revisi sesuai kesepakatan"
            onChange={(items) =>
              update((draft) => {
                draft.footer.highlights = items;
              })
            }
            maxItems={4}
          />
        </Panel>
        <Panel title="Link Footer">
          {renderLinkEditor({
            title: 'Layanan utama',
            links: config.footer.primaryLinks,
            onChange: (links) =>
              update((draft) => {
                draft.footer.primaryLinks = links;
              }),
          })}
          {renderLinkEditor({
            title: 'Produk kreatif',
            links: config.footer.creativeLinks,
            onChange: (links) =>
              update((draft) => {
                draft.footer.creativeLinks = links;
              }),
          })}
        </Panel>
      </div>
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <Panel title="Preview Footer">
          <div className="rounded-2xl bg-zinc-950 p-5 text-zinc-300">
            <p className="font-black text-white">{settings.namaBisnis}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">{settings.footerDescription}</p>
            <p className="mt-4 text-xs text-emerald-400">● {config.footer.statusText}</p>
            <div className="mt-5 space-y-2">
              {config.footer.primaryLinks.slice(0, 4).map((link, index) => (
                <p key={index} className="flex items-center gap-2 text-xs">
                  <Link2 className="h-3 w-3 text-amber-400" /> {link.label}
                </p>
              ))}
            </div>
            <div className="mt-5 rounded-lg bg-emerald-500 px-3 py-2 text-center text-xs font-black text-white">
              {config.footer.contactCta}
            </div>
          </div>
        </Panel>
      </aside>
    </div>
  );

  const content =
    activeTab === 'homepage'
      ? renderHomepage()
      : activeTab === 'process'
        ? renderProcess()
        : activeTab === 'calculator'
          ? renderCalculator()
          : activeTab === 'stats'
            ? renderStats()
            : activeTab === 'whatsapp'
              ? renderWhatsApp()
              : renderFooter();

  return (
    <form onSubmit={submit} className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten publik"
        title="Konten Situs"
        description="Kelola konten dengan formulir visual. Tidak diperlukan ID, JSON, atau format teknis."
        icon={PanelsTopLeft}
        action={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-bold text-zinc-700 hover:bg-zinc-50"
            >
              <RotateCcw className="h-4 w-4" /> Reset default
            </button>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-black text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              <Save className="h-4 w-4" /> {pending ? 'Menyimpan…' : 'Simpan Konten'}
            </button>
          </div>
        }
      />

      {dirty ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Ada perubahan yang belum disimpan.
        </div>
      ) : null}
      {validationError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {validationError}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm">
        <div className="flex min-w-max gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${active ? 'bg-amber-400 text-zinc-950 shadow-sm' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'}`}
              >
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-blue-800">
        <Eye className="h-4 w-4 shrink-0" /> Preview pada setiap tab adalah gambaran ringkas. Tampilan publik
        tetap mengikuti desain website.
      </div>
      {content}

      {showAllHomepagePreview ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-zinc-950/70 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-homepage-preview-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowAllHomepagePreview(false);
          }}
        >
          <div className="w-full max-w-5xl rounded-3xl bg-stone-50 p-5 shadow-2xl sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-wide text-amber-700">
                  Draft saat ini
                </p>
                <h2 id="all-homepage-preview-title" className="mt-1 text-2xl font-black text-zinc-950">
                  Preview semua section Beranda
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Gambaran ringkas urutan konten. Tampilan publik tetap mengikuti desain website.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllHomepagePreview(false)}
                className="rounded-xl border border-zinc-200 bg-white p-2.5 text-zinc-500 hover:bg-zinc-100"
                aria-label="Tutup preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {homepagePreviewOptions.map((option) => (
                <section key={option.key} className="space-y-2">
                  <div className="flex items-center justify-between gap-3 px-1">
                    <h3 className="text-sm font-black text-zinc-800">{option.label}</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setHomepagePreview(option.key);
                        setShowAllHomepagePreview(false);
                      }}
                      className="text-[11px] font-bold text-amber-700 hover:text-amber-900"
                    >
                      Edit & preview bagian ini →
                    </button>
                  </div>
                  <HomepageSectionPreview section={option.key} config={config} />
                </section>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
