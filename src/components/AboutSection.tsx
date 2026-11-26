import { GraduationCap, Code2, Sparkles, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '../data/profile';

const focusIcons = [GraduationCap, Code2, Sparkles, Compass];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-[#A987B8]/12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left narrative column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] text-[#C5A6D6] uppercase mb-3">
              About Me
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4E9E8] tracking-tight mb-8">
              {profile.about.heading}
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] text-[#F4E9E8]/85 leading-[1.78]">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right structured plum editorial panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#2A1238]/75 backdrop-blur-md border border-[#A987B8]/20 p-7 sm:p-8 shadow-[0_20px_50px_-20px_rgba(10,3,15,0.7)]">
              <h3 className="font-serif text-xl font-medium text-[#F4E9E8] mb-6 pb-4 border-b border-[#A987B8]/15">
                Academic &amp; Engineering Focus
              </h3>

              <dl className="space-y-5">
                {profile.about.focusAreas.map((item, idx) => {
                  const Icon = focusIcons[idx % focusIcons.length];
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="mt-0.5 w-9 h-9 rounded-lg bg-[#351B48] border border-[#A987B8]/25 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#C5A6D6]" />
                      </div>
                      <div>
                        <dt className="text-xs font-mono tracking-wider uppercase text-[#A987B8] mb-1">
                          {item.label}
                        </dt>
                        <dd className="text-sm sm:text-[15px] text-[#F4E9E8] leading-snug">
                          {item.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
