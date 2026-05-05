import { NextResponse, type NextRequest } from "next/server";
import { folderSchema } from "@/server/validators/folder";
import { createFolder, listFolders } from "@/server/services/folderService";
import { withApi } from "@/server/next";

export function GET(request: NextRequest) {
  return withApi(request, () => listFolders());
}

export async function POST(request: NextRequest) {
  return withApi(request, async () => {
    const data = folderSchema.parse(await request.json());
    const folder = await createFolder(data);
    return NextResponse.json(folder, { status: 201 });
  });
}
