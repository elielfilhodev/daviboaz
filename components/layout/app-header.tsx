"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Baby, LogOut, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { clearAuthToken } from "@/lib/auth";

type AppHeaderProps = {
  progress?: number;
};

export function AppHeader({ progress = 0 }: AppHeaderProps) {
  const router = useRouter();

  function logout() {
    clearAuthToken();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-background/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-amber-200 bg-card shadow-sm">
              <Baby className="size-5 text-primary" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-serif text-2xl font-semibold leading-tight text-foreground">Enxoval Davi Boaz</span>
              <span className="hidden text-sm text-muted-foreground sm:block">Um cantinho especial para organizar cada detalhe da chegada do nosso bebê.</span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden -space-x-2 sm:flex">
              <Avatar className="size-9 border-card">
                <AvatarFallback>EL</AvatarFallback>
              </Avatar>
              <Avatar className="size-9 border-card">
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" onClick={logout} aria-label="Sair">
                    <LogOut />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Sair</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Sparkles className="size-4 text-gold" />
          <Progress value={progress} className="h-2" />
          <span className="w-12 text-right text-sm font-medium text-muted-foreground">{progress}%</span>
        </div>
      </div>
    </header>
  );
}
