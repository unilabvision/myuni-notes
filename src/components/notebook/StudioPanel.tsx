"use client";

import {
  AudioLines,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  ImageIcon,
  LayoutGrid,
  Network,
  NotebookPen,
  Presentation,
  Video,
} from "lucide-react";
import type { StudioTool } from "@/lib/mock-data";
import { studioTools } from "@/lib/mock-data";

const iconMap = {
  audio: AudioLines,
  slides: Presentation,
  video: Video,
  mindmap: Network,
  reports: FileText,
  flashcards: LayoutGrid,
  quiz: GraduationCap,
  infographic: ImageIcon,
  table: FileSpreadsheet,
} as const;

export function StudioPanel({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  if (collapsed) {
    return (
      <aside className="flex w-12 shrink-0 flex-col items-center border-l border-border bg-surface py-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Studio panelini aç"
          className="rounded-lg p-2 text-muted hover:bg-surface-muted hover:text-foreground"
        >
          <ChevronRight className="h-4 w-4 rotate-180" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="relative flex w-full shrink-0 flex-col border-l border-border bg-surface md:w-[300px] lg:w-[320px]">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Studio</h2>
        <button
          type="button"
          onClick={onToggle}
          aria-label="Studio panelini kapat"
          className="rounded-lg p-1.5 text-muted hover:bg-surface-muted hover:text-foreground"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="scrollbar-thin flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2">
          {studioTools.map((tool) => (
            <StudioToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-ui px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          <NotebookPen className="h-4 w-4" />
          Not ekle
        </button>
      </div>
    </aside>
  );
}

function StudioToolCard({ tool }: { tool: StudioTool }) {
  const Icon = iconMap[tool.icon];
  return (
    <button
      type="button"
      className="flex flex-col items-start gap-3 rounded-xl border border-border bg-background p-3 text-left transition hover:border-primary-ui"
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${tool.accent}22`, color: tool.accent }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-xs font-medium leading-snug">{tool.title}</span>
    </button>
  );
}
