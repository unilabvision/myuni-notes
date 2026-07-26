"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { MoreVertical, Plus } from "lucide-react";
import { NotebookIcon, notebookTintClass } from "@/components/NotebookIcon";
import type { Notebook } from "@/lib/mock-data";

export function CreateNotebookCard() {
  const { isSignedIn } = useAuth();
  const router = useRouter();

  function handleCreate() {
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }
    // Not defteri oluşturma akışı sonra bağlanacak
  }

  return (
    <button
      type="button"
      onClick={handleCreate}
      className="create-card-gradient group flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-border/80 transition hover:-translate-y-0.5 hover:border-primary-ui/60 hover:shadow-[0_12px_40px_-18px_rgba(153,0,0,0.55)]"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-ui/30 bg-gradient-to-br from-primary-ui/20 to-transparent text-primary-ui transition group-hover:border-primary-ui group-hover:bg-primary-ui group-hover:text-white">
        <Plus className="h-6 w-6" />
      </span>
      <span className="px-4 text-center font-[family-name:var(--font-syne)] text-sm font-medium tracking-tight text-foreground/75 transition group-hover:text-foreground">
        Yeni not defteri oluştur
      </span>
    </button>
  );
}

export function NotebookCard({
  notebook,
  index = 0,
}: {
  notebook: Notebook;
  index?: number;
}) {
  return (
    <div
      className={`group relative aspect-[4/3] animate-fade-up overflow-hidden rounded-2xl text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 ${notebookTintClass(notebook.tint)}`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <Link
        href={`/notebook/${notebook.id}`}
        className="absolute inset-0 flex flex-col justify-between p-4"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
          <NotebookIcon icon={notebook.icon} />
        </span>
        <div>
          <h3 className="line-clamp-2 text-base font-semibold leading-snug">
            {notebook.title}
          </h3>
          <p className="mt-2 text-xs text-white/60">
            {notebook.date} · {notebook.sourceCount} kaynak
          </p>
        </div>
      </Link>
      <button
        type="button"
        aria-label="Not defteri menüsü"
        className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-white/70 opacity-0 transition hover:bg-white/10 hover:text-white group-hover:opacity-100"
      >
        <MoreVertical className="h-4 w-4" />
      </button>
    </div>
  );
}

export function FeaturedNotebookCard({ notebook }: { notebook: Notebook }) {
  return (
    <Link
      href={`/notebook/${notebook.id}`}
      className={`group relative flex min-h-[160px] flex-col justify-end overflow-hidden rounded-2xl p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/25 ${notebookTintClass(notebook.tint)}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className="relative">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
          <NotebookIcon icon={notebook.icon} className="h-6 w-6" />
        </div>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
          {notebook.title}
        </h3>
        <p className="mt-1 text-xs text-white/65">
          {notebook.date} · {notebook.sourceCount} kaynak
        </p>
      </div>
    </Link>
  );
}
