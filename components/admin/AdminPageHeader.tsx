import type { LucideIcon } from 'lucide-react';

export default function AdminPageHeader({
  eyebrow,
  title,
  description,
  icon: Icon,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-amber-700">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="mb-1 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-amber-700">
            {eyebrow}
          </p>
          <h1 className="text-2xl font-black tracking-tight text-zinc-950 md:text-3xl">{title}</h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-500">{description}</p>
        </div>
      </div>
      {action}
    </div>
  );
}
