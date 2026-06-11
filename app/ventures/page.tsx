// app/ventures/page.tsx
import StatusBadge from '../components/StatusBadge';

export default function VenturesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Ventures & Initiatives</h1>
      
      {/* Nasnin.Co */}
      <details className="group border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 mb-6 transition-all hover:border-emerald-500/50 open:border-emerald-500">
        <summary className="cursor-pointer p-8 list-none flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Nasnin.Co</h2>
            <div className="mt-2"><StatusBadge status="Scaling Active" /></div>
          </div>
          <span className="text-neutral-400 group-open:rotate-180 transition-transform duration-300">▼</span>
        </summary>
        <div className="px-8 pb-8 text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-6 leading-relaxed">
          <p className="font-bold mb-2">Mission:</p>
          <p className="mb-4">To engineer a resilient, decentralized ecosystem of autonomous ventures that bridge the gap between academic potential and industrial reality, utilizing proof-of-work systems to drive measurable, high-impact growth.</p>
          <p className="font-bold mb-2">Vision:</p>
          <p>To become the premier venture studio for meritocratic innovation, where complex technical challenges are solved by interconnected, sustainable infrastructures that empower individuals and institutions to transcend traditional credentialing.</p>
        </div>
      </details>

      {/* Nasnin The Trainer */}
      <details className="group border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 mb-6 transition-all hover:border-emerald-500/50 open:border-emerald-500">
        <summary className="cursor-pointer p-8 list-none flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Nasnin The Trainer</h2>
            <div className="mt-2"><StatusBadge status="Proven Traction" /></div>
          </div>
          <span className="text-neutral-400 group-open:rotate-180 transition-transform duration-300">▼</span>
        </summary>
        <div className="px-8 pb-8 text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-6 leading-relaxed">
          <p className="font-bold mb-2">Mission:</p>
          <p className="mb-4">To industrialize the transformation of students into industry-ready cybersecurity professionals through a standardized, meritocratic, and proof-of-work validation framework.</p>
          <p className="font-bold mb-2">Vision:</p>
          <p className="mb-6">To become the default technical talent-verification layer for the cybersecurity industry, bridging the gap between raw academic potential and enterprise-grade performance.</p>
          
          <div className="bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg">
            <p className="font-bold text-sm mb-2 uppercase tracking-wider text-emerald-500">Proven Traction</p>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li><strong>Scale:</strong> 1000+ students across 150+ institutions.</li>
              <li><strong>Experience:</strong> 3+ years of hyper-localized field training.</li>
              <li><strong>Domain:</strong> Cybersecurity & professional placement.</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  );
}