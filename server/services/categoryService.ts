import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import { progress } from "../utils/progress";

const categoryInclude = {
  _count: { select: { items: true } },
  items: { select: { completed: true } },
} satisfies Prisma.CategoryInclude;

function serializeCategory(category: Prisma.CategoryGetPayload<{ include: typeof categoryInclude }>) {
  const completedCount = category.items.filter((item) => item.completed).length;
  const itemCount = category._count.items;
  const { items, _count, ...data } = category;
  return { ...data, itemCount, completedCount, progress: progress(completedCount, itemCount) };
}

export async function listCategories(folderId: string) {
  const categories = await prisma.category.findMany({
    where: { folderId },
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    include: categoryInclude,
  });
  return categories.map(serializeCategory);
}

export async function createCategory(folderId: string, data: Omit<Prisma.CategoryUncheckedCreateInput, "folderId">) {
  const category = await prisma.category.create({
    data: { ...data, folderId },
    include: categoryInclude,
  });
  return serializeCategory(category);
}

export async function updateCategory(id: string, data: Prisma.CategoryUpdateInput) {
  const category = await prisma.category.update({ where: { id }, data, include: categoryInclude });
  return serializeCategory(category);
}

export async function deleteCategory(id: string) {
  await prisma.category.delete({ where: { id } });
}
