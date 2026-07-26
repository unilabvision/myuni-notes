export type Notebook = {
  id: string;
  title: string;
  date: string;
  sourceCount: number;
  tint: 1 | 2 | 3 | 4 | 5;
  icon: "brain" | "atom" | "shield" | "book" | "dna";
  featured?: boolean;
  summary?: string;
};

export type Source = {
  id: string;
  name: string;
  type: "pdf" | "github" | "web";
  checked: boolean;
};

export type StudioTool = {
  id: string;
  title: string;
  icon:
    | "audio"
    | "slides"
    | "video"
    | "mindmap"
    | "reports"
    | "flashcards"
    | "quiz"
    | "infographic"
    | "table";
  accent: string;
};

/** Hesaba özel — başlangıçta boş; her kullanıcı kendi not defterlerini görür. */
export const notebooks: Notebook[] = [];

export const sourcesByNotebook: Record<string, Source[]> = {};

export const studioTools: StudioTool[] = [
  { id: "audio", title: "Sesli Özet", icon: "audio", accent: "#7c3aed" },
  { id: "slides", title: "Slayt Sunusu", icon: "slides", accent: "#ca8a04" },
  { id: "video", title: "Videolu Özet", icon: "video", accent: "#16a34a" },
  { id: "mindmap", title: "Zihin Haritası", icon: "mindmap", accent: "#db2777" },
  { id: "reports", title: "Raporlar", icon: "reports", accent: "#b45309" },
  { id: "flashcards", title: "Bilgi kartları", icon: "flashcards", accent: "#92400e" },
  { id: "quiz", title: "Test", icon: "quiz", accent: "#2563eb" },
  { id: "infographic", title: "İnfografik", icon: "infographic", accent: "#9333ea" },
  { id: "table", title: "Veri Tablosu", icon: "table", accent: "#525252" },
];

export function getNotebook(id: string): Notebook | undefined {
  return notebooks.find((n) => n.id === id);
}

export function getSources(notebookId: string): Source[] {
  return sourcesByNotebook[notebookId] ?? [];
}
