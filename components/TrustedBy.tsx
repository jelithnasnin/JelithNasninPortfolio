"use client";
import React from 'react';

export default function TrustedBy() {
  const partners = ["GozoTrips", "Adam", "TAG", "GatherEm", "Silicon Society", "TapGlobe", "TAG", "GatherEm"];
  return (
    <div className="w-full py-12 border-y border-neutral-200 dark:border-neutral-900 overflow-hidden bg-neutral-50/50 dark:bg-neutral-900/10">
      <p className="text-center text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-8">// Trusted by Industry Leaders</p>
      <div className="flex overflow-hidden">
        <div className="flex space-x-16 animate-marquee whitespace-nowrap px-16">
          {partners.map((name, i) => (
            <span key={i} className="text-2xl font-bold text-neutral-400 dark:text-neutral-600">{name}</span>
          ))}
        </div>
      </div>
    </div>
  );
}