"use client";

import { useState } from "react";
import {
  CheckSquare,
  ChevronLeft,
  Code2,
  FileText,
  Globe,
  Plus,
  Search,
  Square,
} from "lucide-react";
import type { Source } from "@/lib/mock-data";

export function SourcesPanel({
  sources: initialSources,
  collapsed,
  onToggle,
}: {
  sources: Source[];
  collapsed: boolean;
  onToggle: () => void;
}) {
  const [sources, setSources] = useState(initialSources);
  const [query, setQuery] = useState("");

  const filtered = sources.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()),
  );

  function toggleSource(id: string) {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s)),
    );
  }

  if (collapsed) {
    return (
      <aside className="flex w-12 shrink-0 flex-col items-center border-r border-border bg-surface py-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Kaynaklar panelini aç"
          className="rounded-lg p-2 text-muted hover:bg-surface-muted hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4 rotate-180" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-r border-border bg-surface md:w-[280px] lg:w-[300px]">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Kaynaklar</h2>
        <button
          type="button"
          onClick={onToggle}
          aria-label="Kaynaklar panelini kapat"
          className="rounded-lg p-1.5 text-muted hover:bg-surface-muted hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3 p-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted px-3 py-2.5 text-sm font-medium transition hover:border-primary-ui hover:text-primary-ui"
        >
          <Plus className="h-4 w-4" />
          Kaynak ekle
        </button>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <Globe className="h-4 w-4 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hızlı Araştırma"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <Search className="h-4 w-4 shrink-0 text-muted" />
        </div>
      </div>

      <ul className="scrollbar-thin flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {filtered.length === 0 ? (
          <li className="px-2 py-6 text-center text-sm text-muted">
            Henüz kaynak yok. Hesabına özel kaynaklar burada listelenir.
          </li>
        ) : (
          filtered.map((source) => (
            <li key={source.id}>
              <button
                type="button"
                onClick={() => toggleSource(source.id)}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-surface-muted"
              >
                {source.checked ? (
                  <CheckSquare className="h-4 w-4 shrink-0 text-primary-ui" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 text-muted" />
                )}
                <SourceTypeIcon type={source.type} />
                <span className="min-w-0 truncate">{source.name}</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </aside>
  );
}

function SourceTypeIcon({ type }: { type: Source["type"] }) {
  if (type === "github") {
    return <Code2 className="h-4 w-4 shrink-0 text-muted" />;
  }
  if (type === "web") {
    return <Globe className="h-4 w-4 shrink-0 text-sky-500" />;
  }
  return <FileText className="h-4 w-4 shrink-0 text-red-500" />;
}
