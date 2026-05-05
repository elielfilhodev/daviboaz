"use client";

import { FormEvent, useEffect, useState } from "react";
import { FolderPlus, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/shared/field";
import type { CreatedBy, Folder } from "@/lib/api";

type FolderFormProps = {
  folder?: Folder;
  trigger?: React.ReactNode;
  onSubmit: (data: { name: string; description: string | null; icon: string | null; createdBy: CreatedBy }) => Promise<void>;
};

export function FolderForm({ folder, trigger, onSubmit }: FolderFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(folder?.name ?? "");
  const [description, setDescription] = useState(folder?.description ?? "");
  const [icon, setIcon] = useState(folder?.icon ?? "");
  const [createdBy, setCreatedBy] = useState<CreatedBy>(folder?.createdBy ?? "ELIEL");

  useEffect(() => {
    if (!open) return;
    setName(folder?.name ?? "");
    setDescription(folder?.description ?? "");
    setIcon(folder?.icon ?? "");
    setCreatedBy(folder?.createdBy ?? "ELIEL");
  }, [folder, open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    await onSubmit({
      name,
      description: description || null,
      icon: icon || null,
      createdBy,
    });
    setLoading(false);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button data-folder-trigger>
            <FolderPlus />
            Nova pasta
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{folder ? "Editar pasta" : "Nova pasta"}</DialogTitle>
          <DialogDescription>Organize uma nova parte do enxoval com nome, descrição e carinho.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Field label="Nome">
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Roupinhas" required />
          </Field>
          <Field label="Descrição">
            <Textarea value={description ?? ""} onChange={(event) => setDescription(event.target.value)} placeholder="Itens para os primeiros meses" />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ícone opcional">
              <Input value={icon ?? ""} onChange={(event) => setIcon(event.target.value)} placeholder="✨" />
            </Field>
            <Field label="Criado por">
              <Select value={createdBy} onValueChange={(value) => setCreatedBy(value as CreatedBy)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ELIEL">Eliel</SelectItem>
                  <SelectItem value="ADNA">Adna</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              <Save />
              {loading ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
