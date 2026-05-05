"use client";

import { FormEvent, useEffect, useState } from "react";
import { Layers3, Save } from "lucide-react";
import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/lib/api";

type CategoryPayload = {
  name: string;
  description: string | null;
  order: number;
};

export function CategoryForm({ category, trigger, onSubmit }: { category?: Category; trigger?: React.ReactNode; onSubmit: (data: CategoryPayload) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [order, setOrder] = useState(category?.order ?? 0);

  useEffect(() => {
    if (!open) return;
    setName(category?.name ?? "");
    setDescription(category?.description ?? "");
    setOrder(category?.order ?? 0);
  }, [category, open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    await onSubmit({ name, description: description || null, order });
    setLoading(false);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="outline">
            <Layers3 />
            Nova categoria
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? "Editar categoria" : "Nova categoria"}</DialogTitle>
          <DialogDescription>Agrupe os itens para encontrar cada detalhe com facilidade.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Field label="Nome">
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Body" required />
          </Field>
          <Field label="Descrição">
            <Textarea value={description ?? ""} onChange={(event) => setDescription(event.target.value)} placeholder="Peças para o dia a dia" />
          </Field>
          <Field label="Ordem de exibição">
            <Input type="number" min={0} value={order} onChange={(event) => setOrder(Number(event.target.value))} />
          </Field>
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
