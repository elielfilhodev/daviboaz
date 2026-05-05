import { prisma } from "../prisma";
import { listFolders } from "./folderService";
import { progress } from "../utils/progress";

export async function getDashboardSummary() {
  const [totalItems, completedItems, folders] = await Promise.all([
    prisma.checklistItem.count(),
    prisma.checklistItem.count({ where: { completed: true } }),
    listFolders(),
  ]);

  return {
    totalItems,
    completedItems,
    pendingItems: totalItems - completedItems,
    progress: progress(completedItems, totalItems),
    folders,
  };
}
