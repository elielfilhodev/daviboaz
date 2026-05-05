import { NextResponse, type NextRequest } from "next/server";
import { deleteItem, updateItem } from "@/server/services/itemService";
import { idParamSchema } from "@/server/validators/common";
import { updateItemSchema } from "@/server/validators/item";
import { withApi } from "@/server/next";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    const data = updateItemSchema.parse(await request.json());
    return updateItem(id, data);
  });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    await deleteItem(id);
    return new NextResponse(null, { status: 204 });
  });
}
