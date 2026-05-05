import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import { progress } from "../utils/progress";

const folderInclude = {
  _count: { select: { items: true } },
  items: { select: { completed: true } },
} satisfies Prisma.FolderInclude;

function serializeFolder(folder: Prisma.FolderGetPayload<{ include: typeof folderInclude }>) {
  const completedCount = folder.items.filter((item) => item.completed).length;
  const itemCount = folder._count.items;
  const { items, _count, ...data } = folder;
  return {
    ...data,
    itemCount,
    completedCount,
    progress: progress(completedCount, itemCount),
  };
}

export async function listFolders() {
  const folders = await prisma.folder.findMany({
    orderBy: { createdAt: "desc" },
    include: folderInclude,
  });
  return folders.map(serializeFolder);
}

export async function getFolder(id: string) {
  const folder = await prisma.folder.findUnique({
    where: { id },
    include: {
      ...folderInclude,
      categories: {
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
        include: {
          _count: { select: { items: true } },
          items: { select: { completed: true } },
        },
      },
    },
  });
  if (!folder) return null;
  return {
    ...serializeFolder(folder),
    categories: folder.categories.map((category) => {
      const completedCount = category.items.filter((item) => item.completed).length;
      const itemCount = category._count.items;
      const { items, _count, ...data } = category;
      return { ...data, itemCount, completedCount, progress: progress(completedCount, itemCount) };
    }),
  };
}

export async function createFolder(data: Prisma.FolderCreateInput) {
  const folder = await prisma.folder.create({ data, include: folderInclude });
  return serializeFolder(folder);
}

export async function updateFolder(id: string, data: Prisma.FolderUpdateInput) {
  const folder = await prisma.folder.update({ where: { id }, data, include: folderInclude });
  return serializeFolder(folder);
}

export async function deleteFolder(id: string) {
  await prisma.folder.delete({ where: { id } });
}
