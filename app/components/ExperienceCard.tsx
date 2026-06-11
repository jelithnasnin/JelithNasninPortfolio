// app/components/ExperienceCard.tsx
export default function ExperienceCard({ title, company, duration, desc }: { 
  title: string, company: string, duration: string, desc: string 
}) {
  return (
    <details className="group border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 mb-4 transition-all">
      <summary className="cursor-pointer p-6 list-none flex justify-between items-center font-bold">
        <div>
          <h3 className="text-lg">{title}</h3>
          <p className="text-xs text-emerald-500 font-mono mt-1">{company}</p>
        </div>
        <span className="text-xs text-neutral-400 group-open:rotate-180 transition-transform">▼</span>
      </summary>
      <div className="px-6 pb-6 text-sm text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-4">
        <p className="mb-2 font-bold text-neutral-900 dark:text-neutral-100">{duration}</p>
        <p>{desc}</p>
      </div>
    </details>
  );
}