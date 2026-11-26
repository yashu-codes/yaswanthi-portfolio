import { useState } from 'react';
import { Mail, Linkedin, Github, ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#A987B8]/12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl bg-gradient-to-br from-[#2A1238]/90 via-[#351B48]/75 to-[#17091F] border border-[#A987B8]/25 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-[0_24px_60px_-20px_rgba(10,3,15,0.85)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C5A6D6]/14 blur-[90px]"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.2em] text-[#C5A6D6] uppercase mb-3">
                Get In Touch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F4E9E8] tracking-tight mb-5">
                {profile.contact.heading}
              </h2>
              <p className="text-base sm:text-lg text-[#BFAEC8] leading-relaxed max-w-xl mb-8">
                {profile.contact.supporting}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#A987B8] to-[#C5A6D6] text-[#17091F] font-semibold text-sm shadow-[0_8px_28px_-6px_rgba(197,166,214,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E9E8]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#17091F]/60 border border-[#A987B8]/30 text-sm font-medium text-[#F4E9E8] hover:border-[#C5A6D6]/60 hover:bg-[#2A1238] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A6D6]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C5A6D6]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#C5A6D6]" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Social & Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-3.5">
              <a
                href={`mailto:${profile.contact.email}`}
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#17091F]/55 border border-[#A987B8]/20 hover:border-[#C5A6D6]/50 hover:bg-[#2A1238]/80 transition-all duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#351B48] border border-[#A987B8]/25 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#C5A6D6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#A987B8]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#F4E9E8] truncate">
                      {profile.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A987B8] group-hover:text-[#F4E9E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#17091F]/55 border border-[#A987B8]/20 hover:border-[#C5A6D6]/50 hover:bg-[#2A1238]/80 transition-all duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#351B48] border border-[#A987B8]/25 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-[#C5A6D6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#A987B8]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#F4E9E8] truncate">
                      Connect on LinkedIn
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A987B8] group-hover:text-[#F4E9E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#17091F]/55 border border-[#A987B8]/20 hover:border-[#C5A6D6]/50 hover:bg-[#2A1238]/80 transition-all duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#351B48] border border-[#A987B8]/25 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-[#C5A6D6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#A987B8]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[#F4E9E8] truncate">
                      github.com/yashu-codes
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A987B8] group-hover:text-[#F4E9E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
