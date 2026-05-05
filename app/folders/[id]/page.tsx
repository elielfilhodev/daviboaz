import { FolderDetailClient } from "@/components/folders/folder-detail-client";

export default async function FolderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FolderDetailClient folderId={id} />;
}
