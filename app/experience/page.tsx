import ExperienceCard from '../components/ExperienceCard';

export default function ExperiencePage() {
  const history = [
    { title: "Founder & Lead Architect", company: "Nasnin.co", duration: "May 2026 - Present", desc: "Leading architectural design and strategic development for proprietary venture projects. Focusing on scalable infrastructure and secure system deployment." },
    { title: "Freelance Internship Trainer", company: "KELTRON", duration: "Apr 2026 - May 2026", desc: "Mentored aspiring engineers in advanced technical stacks, bridging the gap between academic theory and industry-standard development practices." },
    { title: "Cybersecurity Department Head", company: "Cozmek Private Limited", duration: "Jul 2025 - Mar 2026", desc: "Directed security operations, implemented enterprise-grade threat detection protocols, and oversaw the technical hardening of critical digital assets." },
    { title: "Student Intern", company: "RedTeam Hacker Academy", duration: "Sep 2024", desc: "Engaged in offensive security training, vulnerability assessment, and penetration testing methodologies in high-stakes environments." },
    { title: "Student Intern", company: "K-DISC", duration: "Jan 2024 - Mar 2024", desc: "Collaborated on strategic innovation projects for the Kerala Development and Innovation Strategic Council, focusing on digital transformation." },
    { title: "Summer Intern", company: "Technovalley Software", duration: "Apr 2023", desc: "Gained foundational experience in software development lifecycles and collaborative coding environments." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Professional Experience</h1>
      {history.map((exp, i) => (
        <ExperienceCard key={i} {...exp} />
      ))}
    </div>
  );
}