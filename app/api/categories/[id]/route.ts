import { NextResponse, type NextRequest } from "next/server";
import { deleteCategory, updateCategory } from "@/server/services/categoryService";
import { idParamSchema } from "@/server/validators/common";
import { updateCategorySchema } from "@/server/validators/category";
import { withApi } from "@/server/next";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    const data = updateCategorySchema.parse(await request.json());
    return updateCategory(id, data);
  });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    await deleteCategory(id);
    return new NextResponse(null, { status: 204 });
  });
}
