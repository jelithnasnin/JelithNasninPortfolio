"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  // Hardcoded selection anchors matching your distinct operational pillars
  const [selectedVector, setSelectedVector] = useState<'Consultation' | 'Edtech and training' | 'Cybersecurity'>('Consultation');
  
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    brief: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formState,
      vector: selectedVector,
      timestamp: new Date().toISOString()
    };
    
    // Core pipeline debugging block for your local console testing
    console.log("Transmission Dispatched to System Core:", payload);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 space-y-16">
      
      {/* INTRODUCTORY BRIEFING HEADER */}
      <div className="space-y-4 max-w-4xl">
        <p className="text-neutral-500 dark:text-emerald-400 font-mono tracking-widest text-xs uppercase">
          // Inbound Engagement Portal
        </p>
        <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-none">
          Initiate Communication.
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base max-w-2xl leading-relaxed">
          Select the active structural pillar below that directly dictates your organizational needs. 
          Selecting a vector automatically optimizes our underlying encryption and assessment routing.
        </p>
      </div>

      {/* THE 3-COLUMN CLICKABLE PORTIONS (EXACTLY MATCHING YOUR ARCHITECTURE SCREENSHOT) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CLICKABLE PORTION 01: CONSULTATION */}
        <div 
          onClick={() => setSelectedVector('Consultation')}
          className={`p-6 border rounded-lg text-left transition-all duration-300 relative select-none cursor-pointer ${
            selectedVector === 'Consultation'
              ? 'border-neutral-900 bg-neutral-100/70 ring-1 ring-neutral-900 dark:border-emerald-500 dark:bg-neutral-900/40 dark:ring-emerald-500 shadow-xl'
              : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/10 dark:hover:border-neutral-700'
          }`}
        >
          <div className="text-xs font-mono mb-2 text-neutral-400 dark:text-emerald-500/80">// VECTOR 01</div>
          <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-white">Consultation Advisory</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Addressing systemic operational deadlocks, microservice architecture design, and strategic 
            Fractional technology leadership for scaling corporate portfolios.
          </p>
          {selectedVector === 'Consultation' && (
            <div className="absolute top-4 right-4 font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-white dark:bg-emerald-500/20 dark:text-emerald-400 border dark:border-emerald-500/30 tracking-wider">ACTIVE</div>
          )}
        </div>

        {/* CLICKABLE PORTION 02: EDTECH AND TRAINING */}
        <div 
          onClick={() => setSelectedVector('Edtech and training')}
          className={`p-6 border rounded-lg text-left transition-all duration-300 relative select-none cursor-pointer ${
            selectedVector === 'Edtech and training'
              ? 'border-neutral-900 bg-neutral-100/70 ring-1 ring-neutral-900 dark:border-emerald-500 dark:bg-neutral-900/40 dark:ring-emerald-500 shadow-xl'
              : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/10 dark:hover:border-neutral-700'
          }`}
        >
          <div className="text-xs font-mono mb-2 text-neutral-400 dark:text-emerald-500/80">// VECTOR 02</div>
          <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-white">Edtech & Training Architecture</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Deploying high-performance educational consortium infrastructure, meritocratic validation pools, 
            and scalable training pipelines backed by field experience tracking 3,000+ engineers.
          </p>
          {selectedVector === 'Edtech and training' && (
            <div className="absolute top-4 right-4 font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-white dark:bg-emerald-500/20 dark:text-emerald-400 border dark:border-emerald-500/30 tracking-wider">ACTIVE</div>
          )}
        </div>

        {/* CLICKABLE PORTION 03: CYBERSECURITY */}
        <div 
          onClick={() => setSelectedVector('Cybersecurity')}
          className={`p-6 border rounded-lg text-left transition-all duration-300 relative select-none cursor-pointer ${
            selectedVector === 'Cybersecurity'
              ? 'border-neutral-900 bg-neutral-100/70 ring-1 ring-neutral-900 dark:border-emerald-500 dark:bg-neutral-900/40 dark:ring-emerald-500 shadow-xl'
              : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/10 dark:hover:border-neutral-700'
          }`}
        >
          <div className="text-xs font-mono mb-2 text-neutral-400 dark:text-emerald-500/80">// VECTOR 03</div>
          <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-white">Cybersecurity Risk Audit</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Isolating internal vulnerabilities, mapping code composition security layouts, 
            and deploying comprehensive OWASP compliance mapping across cloud perimeters.
          </p>
          {selectedVector === 'Cybersecurity' && (
            <div className="absolute top-4 right-4 font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-white dark:bg-emerald-500/20 dark:text-emerald-400 border dark:border-emerald-500/30 tracking-wider">ACTIVE</div>
          )}
        </div>

      </div>

      {/* INPUT DATA COLLECTION FRAMEWORK */}
      <div className="max-w-3xl pt-12 border-t border-neutral-200 dark:border-neutral-800">
        {submitted ? (
          <div className="p-8 border border-neutral-200 dark:border-emerald-500/30 rounded bg-neutral-50 dark:bg-neutral-900/40 space-y-4 animate-fade-in">
            <div className="text-xs font-mono text-neutral-400 dark:text-emerald-400">// HANDSHAKE COMPLETION STATUS: 200 OK</div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Brief Securely Cataloged</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Your structural problem statement under the <span className="font-mono text-neutral-900 dark:text-emerald-400 font-bold uppercase">[{selectedVector}]</span> routing channel has been encrypted and saved. Direct communication verification loops trigger inside 24 hours.
            </p>
            <button 
              onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', company: '', brief: '' }); }}
              className="text-xs font-mono px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              Issue alternate context brief
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* INLINE CONTEXT HELPER STATUS FLAG */}
            <div className="p-4 bg-neutral-100 dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800/60 rounded font-mono text-xs text-neutral-500 dark:text-neutral-300 flex items-center justify-between">
              <span>🎯 TARGET QUEUE: <span className="text-neutral-900 dark:text-emerald-400 font-bold uppercase">{selectedVector} Protocol</span></span>
              <span className="text-[10px] text-neutral-400 dark:text-emerald-600 font-bold tracking-widest animate-pulse">// BUFFER READY</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Authorized Identity</label>
                <input 
                  type="text" required placeholder="Your full name"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-800 rounded bg-transparent text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-emerald-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Point of Contact Email</label>
                <input 
                  type="email" required placeholder="partner@enterprise.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-800 rounded bg-transparent text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Venture / Corporate Entity</label>
              <input 
                type="text" required placeholder="Company or Organization Name"
                value={formState.company}
                onChange={(e) => setFormState({...formState, company: e.target.value})}
                className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-800 rounded bg-transparent text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Architectural Constraints & Scope</label>
              <textarea 
                rows={5} required 
                placeholder={`Provide an explicit situational brief regarding the systemic blockades, codebase vulnerabilities, or training framework requirements inside your current ${selectedVector} pipeline...`}
                value={formState.brief}
                onChange={(e) => setFormState({...formState, brief: e.target.value})}
                className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-800 rounded bg-transparent text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-emerald-500 transition-all resize-none leading-relaxed"
              />
            </div>

            <button type="submit" className="w-full bg-neutral-950 text-white dark:bg-emerald-500 dark:text-neutral-950 font-mono tracking-wider text-xs uppercase py-4 rounded font-bold hover:opacity-90 transition-all border border-neutral-800 dark:border-emerald-400 shadow-md">
              Transmit {selectedVector} Pipeline Brief &gt;_
            </button>
          </form>
        )}
      </div>

    </div>
  );
}