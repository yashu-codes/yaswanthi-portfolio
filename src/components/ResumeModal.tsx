import { useEffect } from 'react';
import { X, Printer, FileDown } from 'lucide-react';
import { profile, skillCategories } from '../data/profile';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTextResume = () => {
    const lines = [
      `${profile.name}`,
      `${profile.headline}`,
      `${profile.education}`,
      '',
      `Email: ${profile.contact.email}`,
      `LinkedIn: ${profile.contact.linkedin}`,
      `GitHub: ${profile.contact.github}`,
      '',
      'ABOUT',
      ...profile.about.paragraphs,
      '',
      'TECHNICAL SKILLS',
      ...skillCategories.map(
        (cat) => `${cat.label}: ${cat.items.map((i) => i.name).join(', ')}`
      ),
      '',
      'PROJECTS',
      ...projects.flatMap((p) => [
        `${p.title} — ${p.subtitle}`,
        `Technologies: ${p.technologies.join(', ')}`,
        p.description,
        '',
      ]),
      'CERTIFICATIONS & ACHIEVEMENTS',
      ...certifications.map((c) => `- ${c.title} (${c.issuer}): ${c.description}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yaswanthi_G_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#17091F]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#2A1238] border border-[#A987B8]/30 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#A987B8]/20 bg-[#17091F]/60">
          <div>
            <h2 id="resume-modal-title" className="font-serif text-lg font-semibold text-[#F4E9E8]">
              Resume Summary — {profile.name}
            </h2>
            <p className="text-xs text-[#BFAEC8]">
              Save as PDF via Print or download a clean text copy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C5A6D6] text-[#17091F] text-xs font-semibold hover:bg-[#F4E9E8] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#351B48] border border-[#A987B8]/30 text-[#F4E9E8] text-xs font-medium hover:border-[#C5A6D6]/60 transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-[#C5A6D6]" />
              <span>Download .txt</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#BFAEC8] hover:text-[#F4E9E8] hover:bg-[#351B48] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-[#F4E9E8]/90">
          <div className="pb-5 border-b border-[#A987B8]/20">
            <h3 className="font-serif text-2xl font-semibold text-[#F4E9E8] mb-1">
              {profile.name}
            </h3>
            <p className="text-[#C5A6D6] font-medium mb-1">{profile.headline}</p>
            <p className="text-xs text-[#BFAEC8] mb-3">{profile.education}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-[#BFAEC8]">
              <span>{profile.contact.email}</span>
              <span>·</span>
              <span>github.com/yashu-codes</span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase text-[#C5A6D6] mb-2">
              Profile
            </h4>
            <p className="leading-relaxed text-[#F4E9E8]/85">
              {profile.about.paragraphs[0]} {profile.about.paragraphs[1]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase text-[#C5A6D6] mb-2.5">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="text-xs leading-relaxed">
                  <span className="font-semibold text-[#F4E9E8]">{cat.label}:</span>{' '}
                  <span className="text-[#BFAEC8]">
                    {cat.items.map((item) => item.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase text-[#C5A6D6] mb-3">
              Projects
            </h4>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id}>
                  <p className="font-semibold text-[#F4E9E8]">
                    {p.title}{' '}
                    <span className="font-normal text-[#C5A6D6]">— {p.subtitle}</span>
                  </p>
                  <p className="text-xs text-[#BFAEC8] mt-0.5 mb-1">
                    {p.technologies.join(' · ')}
                  </p>
                  <p className="text-xs leading-relaxed text-[#F4E9E8]/80">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase text-[#C5A6D6] mb-2.5">
              Certifications &amp; Learning
            </h4>
            <ul className="space-y-2 text-xs text-[#F4E9E8]/85">
              {certifications.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-[#F4E9E8]">{c.title}</span>{' '}
                  <span className="text-[#C5A6D6]">({c.issuer})</span> — {c.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
