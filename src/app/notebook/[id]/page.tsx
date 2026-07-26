import { notFound } from "next/navigation";
import { NotebookWorkspace } from "@/components/notebook/NotebookWorkspace";
import { getNotebook, getSources, notebooks } from "@/lib/mock-data";

export function generateStaticParams() {
  return notebooks.map((notebook) => ({ id: notebook.id }));
}

export default async function NotebookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const notebook = getNotebook(id);

  if (!notebook) {
    notFound();
  }

  return (
    <NotebookWorkspace notebook={notebook} sources={getSources(notebook.id)} />
  );
}
