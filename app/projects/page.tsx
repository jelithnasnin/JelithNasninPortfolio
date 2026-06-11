// app/projects/page.tsx
import StatusBadge from '../components/StatusBadge';

export default function ProjectsPage() {
  const projects = [
    {
      name: "OSEC(Open Source Education Consortium",
      status: "Active",
      mission: "To industrialise technical mastery by providing an open, scalable, and vendor-neutral digital infrastructure that replaces static credentialing with verifiable, proof-of-work cybersecurity assessments.",
      vision: "To become the global standard for high-fidelity talent verification, ensuring that every student is equipped with the real-world operational skills required to secure the digital landscape.",
      description: "OSEC is the core technical engine of the Nasnin The Trainer from Nasnin.co ecosystem. It is an end-to-end digital architecture designed to bridge the gap between academic theory and industrial reality. Unlike traditional learning management systems focusing on premium payments, OSEC focuses on outcome-based training, providing students with sandboxed environments to demonstrate proficiency in cybersecurity, network architecture, and software composition. It functions as a talent-sourcing pipeline that allows industry partners to recruit pre-vetted, performance-validated professionals directly from our training ecosystem."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>
      
      {projects.map((p, i) => (
        <details key={i} className="group border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 mb-6 transition-all hover:border-emerald-500/50 open:border-emerald-500">
          <summary className="cursor-pointer p-8 list-none flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{p.name}</h2>
              <div className="mt-2"><StatusBadge status={p.status} /></div>
            </div>
            <span className="text-neutral-400 group-open:rotate-180 transition-transform duration-300">▼</span>
          </summary>
          
          <div className="px-8 pb-8 text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-6 leading-relaxed">
            <p className="font-bold mb-2">Mission:</p>
            <p className="mb-4">{p.mission}</p>
            <p className="font-bold mb-2">Vision:</p>
            <p className="mb-6">{p.vision}</p>
            <p className="font-bold mb-2">Description:</p>
            <p>{p.description}</p>
          </div>
        </details>
      ))}
    </div>
  );
}