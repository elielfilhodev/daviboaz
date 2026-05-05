"use client";

import { useEffect, useState } from "react";
import { Baby, CheckCircle2, Clock3, FolderHeart, PlusCircle } from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/layout/app-header";
import { AuthGuard } from "@/components/layout/auth-guard";
import { EmptyState } from "@/components/shared/empty-state";
import { FolderCard } from "@/components/folders/folder-card";
import { FolderForm } from "@/components/folders/folder-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { api, type DashboardSummary, type Folder } from "@/lib/api";

function StatCard({ title, value, icon: Icon }: { title: string; value: string | number; icon: typeof Baby }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-3xl font-semibold">{value}</p>
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-amber-100 text-primary">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

export function DashboardClient() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadSummary() {
    setLoading(true);
    try {
      setSummary(await api<DashboardSummary>("/dashboard/summary"));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível carregar o dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSummary();
  }, []);

  async function createFolder(data: { name: string; description: string | null; icon: string | null; createdBy: Folder["createdBy"] }) {
    await api<Folder>("/folders", { method: "POST", body: JSON.stringify(data) });
    toast.success("Pasta criada com carinho.");
    await loadSummary();
  }

  async function updateFolder(folder: Folder, data: { name: string; description: string | null; icon: string | null; createdBy: Folder["createdBy"] }) {
    await api<Folder>(`/folders/${folder.id}`, { method: "PUT", body: JSON.stringify(data) });
    toast.success("Pasta atualizada.");
    await loadSummary();
  }

  async function deleteFolder(id: string) {
    await api(`/folders/${id}`, { method: "DELETE" });
    toast.success("Pasta excluída.");
    await loadSummary();
  }

  return (
    <AuthGuard>
      <AppHeader progress={summary?.progress ?? 0} />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge variant="gold" className="mb-3">
              Checklist familiar
            </Badge>
            <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">Dashboard do enxoval</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">Tudo começa com o primeiro item do enxoval. Acompanhe o progresso geral e abra cada pasta para cuidar dos detalhes.</p>
          </div>
          <FolderForm onSubmit={createFolder} />
        </section>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : summary ? (
          <>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard title="Total de itens" value={summary.totalItems} icon={Baby} />
              <StatCard title="Concluídos" value={summary.completedItems} icon={CheckCircle2} />
              <StatCard title="Pendentes" value={summary.pendingItems} icon={Clock3} />
              <StatCard title="Progresso geral" value={`${summary.progress}%`} icon={FolderHeart} />
            </section>

            <Card className="border-amber-200/80">
              <CardHeader>
                <CardTitle>Progresso geral</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={summary.progress} className="h-3" />
                <p className="text-sm text-muted-foreground">{summary.completedItems} de {summary.totalItems} itens concluídos.</p>
              </CardContent>
            </Card>

            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-3xl font-semibold">Pastas</h2>
                <Button variant="outline" onClick={() => loadSummary()}>
                  <PlusCircle />
                  Atualizar
                </Button>
              </div>
              {summary.folders.length ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {summary.folders.map((folder) => (
                    <FolderCard key={folder.id} folder={folder} onSubmitUpdate={updateFolder} onDelete={deleteFolder} />
                  ))}
                </div>
              ) : (
                <EmptyState title="Nenhuma pasta criada ainda" description="Crie uma pasta para começar a organizar com carinho." action="Criar primeira pasta" onAction={() => document.querySelector<HTMLButtonElement>("[data-folder-trigger]")?.click()} />
              )}
            </section>
          </>
        ) : null}
      </main>
    </AuthGuard>
  );
}
