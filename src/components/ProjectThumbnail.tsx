import { ShieldCheck, Sparkles, Users, GitCompare, Layers } from 'lucide-react';
import { ProjectVisualVariant } from '../data/projects';

interface ProjectThumbnailProps {
  title: string;
  variant?: ProjectVisualVariant;
}

export function ProjectThumbnail({ title, variant = 'custom' }: ProjectThumbnailProps) {
  if (variant === 'sigma') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#2A1238] via-[#351B48] to-[#17091F] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#A987B8]/20 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#C5A6D6]/85">
          <span>GOVERNANCE MATRIX</span>
          <ShieldCheck className="w-4 h-4 text-[#C5A6D6]" />
        </div>

        {/* Architectural Grid Graphic */}
        <div className="relative my-auto grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg bg-[#17091F]/70 border border-[#A987B8]/25 p-3">
            <div className="h-1.5 w-14 rounded bg-[#C5A6D6]/60 mb-2.5" />
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-[#A987B8]/20" />
              <div className="h-2 w-4/5 rounded bg-[#A987B8]/25" />
              <div className="h-2 w-2/3 rounded bg-[#A987B8]/15" />
            </div>
          </div>
          <div className="rounded-lg bg-[#17091F]/70 border border-[#A987B8]/25 p-3 flex flex-col justify-between">
            <div className="w-6 h-6 rounded-md bg-[#A987B8]/20 border border-[#C5A6D6]/30 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5 text-[#F4E9E8]" />
            </div>
            <div className="h-1.5 w-full rounded bg-[#C5A6D6]/45" />
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-2 border-t border-[#A987B8]/15 text-[11px] text-[#BFAEC8]">
          <span>Mining Asset Registry</span>
          <span className="font-mono text-[#C5A6D6]">S.I.G.M.A.</span>
        </div>
      </div>
    );
  }

  if (variant === 'edumentor') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#17091F] via-[#2A1238] to-[#351B48] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute -bottom-12 -left-10 w-48 h-48 rounded-full bg-[#C5A6D6]/18 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#C5A6D6]/85">
          <span>MENTORING ASSISTANT</span>
          <Sparkles className="w-4 h-4 text-[#C5A6D6]" />
        </div>

        {/* Conversational Study UI Representation */}
        <div className="relative my-auto space-y-2.5">
          <div className="ml-auto w-3/4 rounded-lg bg-[#351B48]/90 border border-[#C5A6D6]/25 px-3 py-2">
            <div className="h-1.5 w-2/3 rounded bg-[#F4E9E8]/55" />
          </div>
          <div className="w-5/6 rounded-lg bg-[#17091F]/75 border border-[#A987B8]/25 px-3 py-2.5 space-y-1.5">
            <div className="h-1.5 w-16 rounded bg-[#C5A6D6]/70" />
            <div className="h-1.5 w-full rounded bg-[#A987B8]/25" />
            <div className="h-1.5 w-4/5 rounded bg-[#A987B8]/20" />
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-2 border-t border-[#A987B8]/15 text-[11px] text-[#BFAEC8]">
          <span>Guided Study Support</span>
          <span className="font-mono text-[#C5A6D6]">EduMentor AI</span>
        </div>
      </div>
    );
  }

  if (variant === 'student') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#2A1238] via-[#17091F] to-[#351B48] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#A987B8]/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#C5A6D6]/85">
          <span>RECORD DIRECTORY</span>
          <Users className="w-4 h-4 text-[#C5A6D6]" />
        </div>

        {/* Structured Table Representation */}
        <div className="relative my-auto rounded-lg bg-[#17091F]/75 border border-[#A987B8]/25 p-3 space-y-2">
          <div className="flex items-center gap-2 pb-1.5 border-b border-[#A987B8]/15">
            <div className="h-1.5 w-10 rounded bg-[#C5A6D6]/60" />
            <div className="h-1.5 w-16 rounded bg-[#A987B8]/35" />
            <div className="ml-auto h-1.5 w-8 rounded bg-[#A987B8]/35" />
          </div>
          {[1, 2, 3].map((row) => (
            <div key={row} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-sm bg-[#C5A6D6]/50" />
              <div className="h-1.5 w-24 rounded bg-[#F4E9E8]/25" />
              <div className="ml-auto h-1.5 w-12 rounded bg-[#A987B8]/25" />
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between pt-2 border-t border-[#A987B8]/15 text-[11px] text-[#BFAEC8]">
          <span>Academic Data Workflows</span>
          <span className="font-mono text-[#C5A6D6]">Python App</span>
        </div>
      </div>
    );
  }

  if (variant === 'entity') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#351B48] via-[#2A1238] to-[#17091F] p-5 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute -top-8 left-8 w-40 h-40 rounded-full bg-[#C5A6D6]/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#C5A6D6]/85">
          <span>ENTITY RESOLUTION</span>
          <GitCompare className="w-4 h-4 text-[#C5A6D6]" />
        </div>

        {/* Entity Matching Diagram */}
        <div className="relative my-auto flex items-center justify-between gap-3">
          <div className="flex-1 rounded-lg bg-[#17091F]/75 border border-[#A987B8]/25 p-3 space-y-1.5">
            <div className="h-1.5 w-12 rounded bg-[#C5A6D6]/60" />
            <div className="h-1.5 w-full rounded bg-[#A987B8]/25" />
            <div className="h-1.5 w-3/4 rounded bg-[#A987B8]/20" />
          </div>
          <div className="w-8 h-8 rounded-full bg-[#351B48] border border-[#C5A6D6]/40 flex items-center justify-center shrink-0">
            <GitCompare className="w-3.5 h-3.5 text-[#F4E9E8]" />
          </div>
          <div className="flex-1 rounded-lg bg-[#17091F]/75 border border-[#A987B8]/25 p-3 space-y-1.5">
            <div className="h-1.5 w-12 rounded bg-[#C5A6D6]/60" />
            <div className="h-1.5 w-full rounded bg-[#A987B8]/25" />
            <div className="h-1.5 w-4/5 rounded bg-[#A987B8]/20" />
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-2 border-t border-[#A987B8]/15 text-[11px] text-[#BFAEC8]">
          <span>Business Record Matching</span>
          <span className="font-mono text-[#C5A6D6]">Python</span>
        </div>
      </div>
    );
  }

  // Default fallback for any future custom project added without an image
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#2A1238] via-[#351B48] to-[#17091F] p-5 flex flex-col justify-between overflow-hidden select-none">
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#C5A6D6]/85">
        <span>PROJECT PREVIEW</span>
        <Layers className="w-4 h-4 text-[#C5A6D6]" />
      </div>
      <div className="relative my-auto text-center px-4">
        <p className="font-serif text-xl font-medium text-[#F4E9E8]">{title}</p>
      </div>
      <div className="relative pt-2 border-t border-[#A987B8]/15 text-[11px] text-[#BFAEC8]">
        <span>Software Engineering</span>
      </div>
    </div>
  );
}
