import { useState } from 'react';
import {
  Terminal,
  Cpu,
  Globe,
  Palette,
  Braces,
  Database,
  GitBranch,
  Github,
  Code2,
  Workflow,
  Bot,
} from 'lucide-react';
import { motion } from 'motion/react';
import { skillCategories, SkillItem } from '../data/profile';

const iconMap: Record<SkillItem['iconKey'], typeof Terminal> = {
  python: Terminal,
  c: Cpu,
  html: Globe,
  css: Palette,
  javascript: Braces,
  mysql: Database,
  git: GitBranch,
  github: Github,
  vscode: Code2,
  n8n: Workflow,
  ai: Bot,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#2A1238]/35 border-t border-[#A987B8]/12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#C5A6D6] uppercase mb-3">
              Technical Skills
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4E9E8] tracking-tight">
              Tools &amp; Technologies I Work With
            </h2>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#2A1238]/90 border border-[#A987B8]/20"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#C5A6D6] text-[#17091F] font-semibold'
                  : 'text-[#BFAEC8] hover:text-[#F4E9E8]'
              }`}
            >
              All
            </button>
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === category.id
                    ? 'bg-[#C5A6D6] text-[#17091F] font-semibold'
                    : 'text-[#BFAEC8] hover:text-[#F4E9E8]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-[#351B48]/70 backdrop-blur-md border border-[#A987B8]/20 p-6 sm:p-7 hover:border-[#C5A6D6]/45 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_12px_35px_-18px_rgba(10,3,15,0.8)]"
            >
              <div className="mb-5 pb-4 border-b border-[#A987B8]/15">
                <h3 className="font-serif text-xl font-semibold text-[#F4E9E8] mb-1.5">
                  {category.label}
                </h3>
                <p className="text-xs text-[#BFAEC8] leading-relaxed">
                  {category.summary}
                </p>
              </div>

              <ul className="space-y-3">
                {category.items.map((skill) => {
                  const Icon = iconMap[skill.iconKey];
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-[#2A1238]/75 transition-colors duration-150"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#2A1238] border border-[#A987B8]/25 flex items-center justify-center shrink-0 group-hover:border-[#C5A6D6]/40 transition-colors">
                        <Icon className="w-4 h-4 text-[#C5A6D6]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F4E9E8] leading-tight">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[#BFAEC8]/90 truncate mt-0.5">
                          {skill.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
