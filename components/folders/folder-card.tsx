"use client";

import Link from "next/link";
import { Edit3, ExternalLink, FolderOpen } from "lucide-react";
import { DeleteConfirm } from "@/components/shared/delete-confirm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FolderForm } from "@/components/folders/folder-form";
import type { Folder } from "@/lib/api";

type FolderCardProps = {
  folder: Folder;
  onSubmitUpdate: (folder: Folder, data: { name: string; description: string | null; icon: string | null; createdBy: Folder["createdBy"] }) => Promise<void>;
  onDelete: (id: string) => void;
};

export function FolderCard({ folder, onSubmitUpdate, onDelete }: FolderCardProps) {
  return (
    <Card className="group transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber-100 text-xl text-primary">
              {folder.icon || <FolderOpen className="size-5" />}
            </span>
            <div className="min-w-0">
              <CardTitle className="truncate text-2xl">{folder.name}</CardTitle>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{folder.description || "Pasta do enxoval do Davi Boaz"}</p>
            </div>
          </div>
          <Badge variant="gold">{folder.createdBy === "ELIEL" ? "Eliel" : "Adna"}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-secondary/55 p-3">
            <p className="text-muted-foreground">Itens</p>
            <p className="text-xl font-semibold">{folder.itemCount}</p>
          </div>
          <div className="rounded-lg bg-secondary/55 p-3">
            <p className="text-muted-foreground">Concluídos</p>
            <p className="text-xl font-semibold">{folder.completedCount}</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progresso</span>
            <span className="font-medium">{folder.progress}%</span>
          </div>
          <Progress value={folder.progress} />
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <Button asChild variant="secondary">
          <Link href={`/folders/${folder.id}`}>
            <ExternalLink />
            Ver detalhes
          </Link>
        </Button>
        <div className="flex items-center gap-1">
          <FolderForm
            folder={folder}
            onSubmit={(data) => onSubmitUpdate(folder, data)}
            trigger={
              <Button variant="ghost" size="icon" aria-label="Editar">
                <Edit3 />
              </Button>
            }
          />
          <DeleteConfirm title="Excluir pasta?" description="A pasta, categorias e itens relacionados serão removidos." onConfirm={() => onDelete(folder.id)} />
        </div>
      </CardFooter>
    </Card>
  );
}
