// components/StatusBadge.tsx
export default function StatusBadge({ status }: { status: string }) {
  return (
    <div className="flex items-center space-x-2">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span className="text-[10px] font-mono uppercase text-emerald-500 font-bold">
        {status}
      </span>
    </div>
  );
}