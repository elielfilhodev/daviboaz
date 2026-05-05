import { NextResponse, type NextRequest } from "next/server";
import { deleteFolder, getFolder, updateFolder } from "@/server/services/folderService";
import { idParamSchema } from "@/server/validators/common";
import { updateFolderSchema } from "@/server/validators/folder";
import { withApi } from "@/server/next";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const parsed = idParamSchema.parse(await params);
    const folder = await getFolder(parsed.id);
    if (!folder) return NextResponse.json({ message: "Pasta não encontrada." }, { status: 404 });
    return folder;
  });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const parsed = idParamSchema.parse(await params);
    const data = updateFolderSchema.parse(await request.json());
    return updateFolder(parsed.id, data);
  });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const parsed = idParamSchema.parse(await params);
    await deleteFolder(parsed.id);
    return new NextResponse(null, { status: 204 });
  });
}
