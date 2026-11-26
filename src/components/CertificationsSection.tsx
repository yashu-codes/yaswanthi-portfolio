import { Award, Bot, BookOpen, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { certifications } from '../data/certifications';

const certIcons = [Bot, Award, BookOpen];

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 bg-[#2A1238]/35 border-t border-[#A987B8]/12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-[#C5A6D6] uppercase mb-3">
            Certifications &amp; Achievements
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4E9E8] tracking-tight mb-4">
            Learning, Growing &amp; Achieving
          </h2>
          <p className="text-base text-[#BFAEC8] leading-relaxed">
            Verified technical coursework, developer badges, and continuous hands-on learning milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((item, idx) => {
            const Icon = certIcons[idx % certIcons.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col rounded-2xl bg-[#351B48]/70 backdrop-blur-md border border-[#A987B8]/20 p-6 sm:p-7 hover:border-[#C5A6D6]/45 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_12px_35px_-18px_rgba(10,3,15,0.8)]"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#2A1238] border border-[#A987B8]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C5A6D6]" />
                  </div>
                  <span className="text-xs font-mono text-[#A987B8] text-right">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs font-medium text-[#C5A6D6] mb-1.5">
                  {item.issuer}
                </p>

                <h3 className="font-serif text-xl font-semibold text-[#F4E9E8] tracking-tight mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#F4E9E8]/80 leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>

                <div className="pt-4 border-t border-[#A987B8]/15 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#BFAEC8]">
                    {item.focusAreas.map((area, areaIdx) => (
                      <span key={area} className="inline-flex items-center gap-2">
                        <span>{area}</span>
                        {areaIdx < item.focusAreas.length - 1 && (
                          <span aria-hidden="true" className="text-[#A987B8]/50">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View credential for ${item.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C5A6D6] hover:text-[#F4E9E8] transition-colors shrink-0"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
