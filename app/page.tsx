"use client";
import TrustedBy from '../components/TrustedBy';


export default function HomePage() {
  const capabilities = [
    { num: "01", title: "Cyber Defense & Risk Mitigation", desc: "Formally led cybersecurity departments managing deep perimeter networks, advanced penetration auditing, and threat landscape modeling." },
    { num: "02", title: "Cross-Domain Operations", desc: "Active founder managing a diverse portfolio of ventures, untangling operational blockades across digital commerce and AI." },
    { num: "03", title: "Human Capital Architecture", desc: "Designed technical training pipelines that managed, upskilled, and mentored over 3,000+ engineers." }
  ];

  return (
    <div className="space-y-24 py-12">
      {/* 1. HERO CONTENT */}
      <div className="max-w-7xl mx-auto px-6 space-y-6 max-w-4xl">
        <p className="text-neutral-500 dark:text-emerald-400 font-mono tracking-widest text-xs uppercase"> Principal Technical Advisory & Venture Studio</p>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-tight">
          Engineering Resilient Systems. Scaling Decentralized Ventures.
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-xl max-w-3xl leading-relaxed">
          Deploying specialized expertise across system perimeter diagnostics, infrastructure design, and zero-bias proof-of-work architectures to eliminate execution bottlenecks.
        </p>
      </div>

      {/* 2. CAPABILITIES GRID */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((cap, i) => (
          <div key={i} className="p-8 border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 rounded-xl">
            <div className="text-xs font-mono text-emerald-500 mb-2">// CAPABILITY {cap.num}</div>
            <h3 className="text-xl font-bold mb-2">{cap.title}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{cap.desc}</p>
          </div>
        ))}
      </div>

      {/* 3. TRUSTED BY MARQUEE */}
      <TrustedBy />
    </div>
  );
}