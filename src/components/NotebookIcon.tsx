import {
  Atom,
  BookOpen,
  Brain,
  Dna,
  Shield,
  type LucideIcon,
} from "lucide-react";
import type { Notebook } from "@/lib/mock-data";

const iconMap: Record<Notebook["icon"], LucideIcon> = {
  brain: Brain,
  atom: Atom,
  shield: Shield,
  book: BookOpen,
  dna: Dna,
};

const tintClass: Record<Notebook["tint"], string> = {
  1: "bg-[var(--card-tint-1)]",
  2: "bg-[var(--card-tint-2)]",
  3: "bg-[var(--card-tint-3)]",
  4: "bg-[var(--card-tint-4)]",
  5: "bg-[var(--card-tint-5)]",
};

const iconColor: Record<Notebook["icon"], string> = {
  brain: "text-rose-400",
  atom: "text-violet-400",
  shield: "text-sky-400",
  book: "text-neutral-200",
  dna: "text-emerald-400",
};

export function NotebookIcon({
  icon,
  className = "h-7 w-7",
}: {
  icon: Notebook["icon"];
  className?: string;
}) {
  const Icon = iconMap[icon];
  return <Icon className={`${className} ${iconColor[icon]}`} strokeWidth={1.75} />;
}

export function notebookTintClass(tint: Notebook["tint"]) {
  return tintClass[tint];
}
