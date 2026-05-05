import { NextResponse, type NextRequest } from "next/server";
import { createCategory, listCategories } from "@/server/services/categoryService";
import { idParamSchema } from "@/server/validators/common";
import { categorySchema } from "@/server/validators/category";
import { withApi } from "@/server/next";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    return listCategories(id);
  });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    const data = categorySchema.parse(await request.json());
    const category = await createCategory(id, data);
    return NextResponse.json(category, { status: 201 });
  });
}
