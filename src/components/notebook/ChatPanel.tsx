"use client";

import { useState } from "react";
import {
  ArrowUp,
  Copy,
  Filter,
  MoreHorizontal,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { NotebookIcon } from "@/components/NotebookIcon";
import type { Notebook } from "@/lib/mock-data";

export function ChatPanel({ notebook }: { notebook: Notebook }) {
  const [message, setMessage] = useState("");
  const activeSources = notebook.sourceCount;

  return (
    <section className="relative flex min-w-0 flex-1 flex-col bg-background">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Sohbet</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-lg p-1.5 text-muted hover:bg-surface-muted hover:text-foreground"
            aria-label="Filtrele"
          >
            <Filter className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg p-1.5 text-muted hover:bg-surface-muted hover:text-foreground"
            aria-label="Daha fazla"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="scrollbar-thin flex-1 overflow-y-auto px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-2xl animate-fade-in">
          <div className="mb-5 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-muted">
              <NotebookIcon icon={notebook.icon} className="h-8 w-8" />
            </span>
          </div>

          <h3 className="text-center font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight sm:text-3xl">
            {notebook.title}
          </h3>
          <p className="mt-2 text-center text-sm text-muted">
            {activeSources} kaynak · {notebook.date}
          </p>

          {notebook.summary ? (
            <div className="mt-8 rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm leading-relaxed text-foreground/90">
                {notebook.summary.split("Quantum Natural Language Processing (QNLP)").map((part, i, arr) =>
                  i < arr.length - 1 ? (
                    <span key={i}>
                      {part}
                      <strong className="font-semibold text-primary-ui">
                        Quantum Natural Language Processing (QNLP)
                      </strong>
                    </span>
                  ) : (
                    <span key={i}>{part}</span>
                  ),
                )}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium transition hover:border-primary-ui hover:text-primary-ui"
                >
                  Notlara kaydet
                </button>
                <button
                  type="button"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-muted"
                  aria-label="Kopyala"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-muted"
                  aria-label="Beğen"
                >
                  <ThumbsUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-muted"
                  aria-label="Beğenme"
                >
                  <ThumbsDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              className="rounded-full border border-border bg-surface px-4 py-2 text-left text-sm text-muted transition hover:border-primary-ui hover:text-foreground"
            >
              How can quantum principles improve Natural Language Processing
              efficiency?
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-surface/80 p-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-end gap-2 rounded-2xl border border-border bg-background px-3 py-2">
          <div className="min-w-0 flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={1}
              placeholder="Yazmaya başlayın..."
              className="max-h-32 w-full resize-none bg-transparent py-2 text-sm outline-none placeholder:text-muted"
            />
            <p className="pb-1 text-xs text-muted">{activeSources} kaynak</p>
          </div>
          <button
            type="button"
            aria-label="Gönder"
            className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-ui text-white transition hover:bg-primary-hover disabled:opacity-40"
            disabled={!message.trim()}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[11px] text-muted">
          MyUNI Notes yanlış bilgiler gösterebilir. Bu nedenle, verdiği yanıtları
          doğrulayın.
        </p>
      </div>
    </section>
  );
}
