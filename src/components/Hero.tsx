import { useRef, useState, useEffect, ChangeEvent } from 'react';
import { ArrowDownRight, Download, Mail, Camera, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

const STORAGE_KEY = 'yaswanthi_portfolio_portrait_v1';

export function Hero({ onOpenResume }: HeroProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localPhoto, setLocalPhoto] = useState<string>('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setLocalPhoto(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const activePhotoSrc = localPhoto || profile.photoUrl;
  const showImage = Boolean(activePhotoSrc) && !imageError;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageError(false);
        setLocalPhoto(reader.result);
        try {
          localStorage.setItem(STORAGE_KEY, reader.result);
        } catch {
          // If image exceeds storage quota, still display in current session
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = () => {
    setLocalPhoto('');
    setImageError(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Subtle ambient aubergine-lavender backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[8%] w-[420px] h-[420px] rounded-full bg-[#A987B8]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[4%] w-[340px] h-[340px] rounded-full bg-[#351B48]/50 blur-[100px]"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="font-mono text-xs sm:text-[13px] tracking-[0.22em] text-[#C5A6D6] uppercase mb-5">
              {profile.hero.eyebrow}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#F4E9E8] mb-6 max-w-2xl">
              {profile.hero.heading}
            </h1>

            <p className="text-sm sm:text-[15px] font-medium text-[#C5A6D6] mb-6 leading-relaxed">
              {profile.education} <span aria-hidden="true" className="mx-2 text-[#A987B8]/60">·</span>{' '}
              <span className="text-[#F4E9E8]/90">{profile.headline}</span>
            </p>

            <p className="text-base sm:text-lg text-[#F4E9E8]/85 leading-[1.7] mb-4 max-w-xl">
              {profile.hero.intro}
            </p>

            <p className="text-sm sm:text-base text-[#BFAEC8] leading-relaxed mb-9 max-w-xl">
              {profile.hero.supporting}
            </p>

            {/* Primary CTA Hierarchy */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#A987B8] to-[#C5A6D6] text-[#17091F] font-semibold text-sm shadow-[0_8px_28px_-6px_rgba(197,166,214,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E9E8]"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2A1238]/80 border border-[#A987B8]/30 text-[#F4E9E8] font-medium text-sm hover:bg-[#351B48] hover:border-[#C5A6D6]/60 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A6D6]"
              >
                <Mail className="w-4 h-4 text-[#C5A6D6]" />
                Let&apos;s Connect
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent border border-[#A987B8]/25 text-[#C5A6D6] font-medium text-sm hover:text-[#F4E9E8] hover:border-[#C5A6D6]/55 hover:bg-[#2A1238]/50 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A6D6] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </motion.div>

          {/* Right Column: Portrait Frame with Subtle Lavender Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Soft lavender radial glow behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#C5A6D6]/25 via-[#A987B8]/10 to-transparent blur-2xl opacity-80"
              />

              <div className="relative rounded-[1.75rem] p-3 bg-[#2A1238]/80 backdrop-blur-xl border border-[#A987B8]/25 shadow-[0_24px_60px_-15px_rgba(10,3,15,0.75)]">
                <div className="relative aspect-[4/5] w-full rounded-[1.25rem] overflow-hidden bg-gradient-to-b from-[#351B48] via-[#2A1238] to-[#17091F] border border-[#C5A6D6]/15 flex items-center justify-center">
                  {showImage ? (
                    <img
                      src={activePhotoSrc}
                      alt={`${profile.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    /* Editorial Monogram Frame (displayed when no photo file is attached) */
                    <div className="relative w-full h-full flex flex-col items-center justify-between p-8 text-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(197,166,214,0.16),transparent_62%)]"
                      />

                      <div className="relative w-full flex items-center justify-between text-[11px] font-mono tracking-widest text-[#BFAEC8]/80">
                        <span>PORTFOLIO</span>
                        <span>B.TECH CSE</span>
                      </div>

                      <div className="relative flex flex-col items-center my-auto">
                        <div className="w-36 h-36 rounded-full border border-[#C5A6D6]/35 bg-[#17091F]/55 shadow-[0_0_50px_-10px_rgba(197,166,214,0.35)] flex items-center justify-center mb-6">
                          <span className="font-serif text-5xl font-semibold tracking-tight text-[#F4E9E8]">
                            {profile.initials}
                          </span>
                        </div>
                        <p className="font-serif text-2xl font-medium text-[#F4E9E8] mb-1.5">
                          {profile.name}
                        </p>
                        <p className="text-xs text-[#C5A6D6] tracking-wide max-w-[230px] leading-relaxed">
                          Software Development &amp; Intelligent Automation
                        </p>
                      </div>

                      <div className="relative w-full pt-4 border-t border-[#A987B8]/15 flex items-center justify-center">
                        <span className="text-[11px] text-[#BFAEC8]/80">
                          Python · Full-Stack Web · AI Tools
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Subtle corner control so Yaswanthi can preview her exact local photo file */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    aria-label="Upload profile photograph"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                    {localPhoto && (
                      <button
                        type="button"
                        onClick={handleResetPhoto}
                        title="Restore default portrait frame"
                        aria-label="Restore default portrait frame"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#17091F]/80 backdrop-blur-md border border-[#A987B8]/30 text-[#C5A6D6] hover:text-[#F4E9E8] hover:border-[#C5A6D6]/60 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      title="Load your photograph"
                      aria-label="Load your photograph"
                      className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg bg-[#17091F]/80 backdrop-blur-md border border-[#A987B8]/30 text-[11px] font-medium text-[#F4E9E8]/90 hover:text-[#F4E9E8] hover:border-[#C5A6D6]/60 transition-colors cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#C5A6D6]" />
                      <span>{showImage ? 'Change Photo' : 'Add Photo'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
