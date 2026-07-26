"use client";

import { useState, type ReactNode } from "react";
import { BarChart3, Plus, Settings, Share2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { ChatPanel } from "@/components/notebook/ChatPanel";
import { SourcesPanel } from "@/components/notebook/SourcesPanel";
import { StudioPanel } from "@/components/notebook/StudioPanel";
import type { Notebook, Source } from "@/lib/mock-data";

export function NotebookWorkspace({
  notebook,
  sources,
}: {
  notebook: Notebook;
  sources: Source[];
}) {
  const [sourcesCollapsed, setSourcesCollapsed] = useState(false);
  const [studioCollapsed, setStudioCollapsed] = useState(false);

  return (
    <div className="flex h-dvh flex-col bg-background">
      <AppHeader
        title={notebook.title}
        actions={
          <>
            <button
              type="button"
              className="hidden items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background transition hover:opacity-90 sm:inline-flex"
            >
              <Plus className="h-3.5 w-3.5" />
              Not defteri oluştur
            </button>
            <IconAction label="Analiz">
              <BarChart3 className="h-4 w-4" />
            </IconAction>
            <IconAction label="Paylaş">
              <Share2 className="h-4 w-4" />
            </IconAction>
            <IconAction label="Ayarlar">
              <Settings className="h-4 w-4" />
            </IconAction>
            <span className="rounded-md bg-primary-ui/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-ui">
              PRO
            </span>
          </>
        }
      />

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <div className={`${sourcesCollapsed ? "" : "hidden md:flex"} md:contents`}>
          <SourcesPanel
            sources={sources}
            collapsed={sourcesCollapsed}
            onToggle={() => setSourcesCollapsed((v) => !v)}
          />
        </div>

        <ChatPanel notebook={notebook} />

        <div className={`${studioCollapsed ? "" : "hidden lg:flex"} lg:contents`}>
          <StudioPanel
            collapsed={studioCollapsed}
            onToggle={() => setStudioCollapsed((v) => !v)}
          />
        </div>
      </div>
    </div>
  );
}

function IconAction({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="hidden h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition hover:border-primary-ui hover:text-primary-ui sm:inline-flex"
    >
      {children}
    </button>
  );
}
