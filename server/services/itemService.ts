import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";

type ItemFilters = {
  status: "all" | "pending" | "completed";
  priority: "all" | "LOW" | "MEDIUM" | "HIGH";
  search: string;
  sort: "priority" | "name" | "status" | "createdAt";
};

export async function listItems(folderId: string, filters: ItemFilters) {
  const where: Prisma.ChecklistItemWhereInput = {
    folderId,
    ...(filters.status === "completed" ? { completed: true } : {}),
    ...(filters.status === "pending" ? { completed: false } : {}),
    ...(filters.priority !== "all" ? { priority: filters.priority } : {}),
    ...(filters.search ? { name: { contains: filters.search, mode: "insensitive" } } : {}),
  };

  const orderBy: Prisma.ChecklistItemOrderByWithRelationInput[] =
    filters.sort === "priority"
      ? [{ priority: "desc" }, { createdAt: "desc" }]
      : filters.sort === "name"
        ? [{ name: "asc" }]
        : filters.sort === "status"
          ? [{ completed: "asc" }, { createdAt: "desc" }]
          : [{ createdAt: "desc" }];

  return prisma.checklistItem.findMany({
    where,
    orderBy,
    include: { category: true },
  });
}

export async function createItem(data: Prisma.ChecklistItemUncheckedCreateInput) {
  return prisma.checklistItem.create({ data, include: { category: true } });
}

export async function updateItem(id: string, data: Prisma.ChecklistItemUpdateInput) {
  return prisma.checklistItem.update({ where: { id }, data, include: { category: true } });
}

export async function checkItem(id: string, completed: boolean) {
  return prisma.checklistItem.update({ where: { id }, data: { completed }, include: { category: true } });
}

export async function deleteItem(id: string) {
  await prisma.checklistItem.delete({ where: { id } });
}
