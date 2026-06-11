import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-24 space-y-16">
      
      {/* SECTION HEADER */}
      <div className="space-y-3 max-w-3xl">
        <p className="text-neutral-500 dark:text-emerald-400 font-mono tracking-widest text-xs uppercase">
          // Core Philosophy & Framework
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          Systemic Principles.
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed">
          True engineering capability cannot be captured by traditional corporate credentials. 
          I operate on raw merit, transparent validation, and execution systems designed for longevity.
        </p>
      </div>

      {/* THREE CORE STRATEGIC PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        
        <div className="space-y-3 p-6 border border-neutral-200 dark:border-neutral-900 rounded-lg">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white font-mono">// 01. Proof-of-Work Baseline</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Hiring and vendor evaluation mechanisms shouldn't rely on clean resumes; they should demand un-gameable technical output. I build digital architectures that validate talent purely through automated, objective sandbox testing profiles.
          </p>
        </div>

        <div className="space-y-3 p-6 border border-neutral-200 dark:border-neutral-900 rounded-lg">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white font-mono">// 02. Evading the Founder's Trap</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Early-stage ventures collapse when technical founders mistake micro-management for control. My advisory structures focus on building integrated, autonomous AI coordination models and clean delegation vectors to let companies scale beyond their creators.
          </p>
        </div>

        <div className="space-y-3 p-6 border border-neutral-200 dark:border-neutral-900 rounded-lg">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white font-mono">// 03. Secure Architecture First</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Security isn't an afterthought checklist added right before launch—it is an ongoing operational posture. From software component dependencies to multi-vendor validation endpoints, every single asset layer must be designed to withstand failures out-of-the-box.
          </p>
        </div>

        <div className="space-y-3 p-6 border border-neutral-200 dark:border-neutral-900 rounded-lg">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white font-mono">// 04. Long-Horizon Gratification</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Bypassing superficial quick wins to build resilient systems. Whether stabilizing multi-vendor commerce engines or structuring educational pipelines, execution must prioritize systemic health over immediate vanity benchmarks.
          </p>
        </div>

      </div>

    </div>
  );
}