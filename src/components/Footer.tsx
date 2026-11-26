import { Mail, Linkedin, Github } from 'lucide-react';
import { profile } from '../data/profile';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#A987B8]/15 bg-[#17091F] py-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-[#BFAEC8]">
          Designed &amp; Built by <span className="text-[#F4E9E8] font-medium">{profile.name}</span>
        </p>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#BFAEC8]">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4E9E8] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label="Send email to Yaswanthi G."
            className="w-9 h-9 rounded-lg bg-[#2A1238] border border-[#A987B8]/25 flex items-center justify-center text-[#C5A6D6] hover:text-[#F4E9E8] hover:border-[#C5A6D6]/60 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yaswanthi G. LinkedIn profile"
            className="w-9 h-9 rounded-lg bg-[#2A1238] border border-[#A987B8]/25 flex items-center justify-center text-[#C5A6D6] hover:text-[#F4E9E8] hover:border-[#C5A6D6]/60 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yaswanthi G. GitHub profile"
            className="w-9 h-9 rounded-lg bg-[#2A1238] border border-[#A987B8]/25 flex items-center justify-center text-[#C5A6D6] hover:text-[#F4E9E8] hover:border-[#C5A6D6]/60 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
