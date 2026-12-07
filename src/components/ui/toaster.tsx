"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";

import { toast, EVENTO_TOAST, type DetalheToast, type TipoToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

type Item = DetalheToast & { id: number };
const DURACAO = 4500;
const ICONE: Record<TipoToast, React.ComponentType<{ className?: string }>> = { ok: CheckCircle2, erro: XCircle, aviso: AlertTriangle, info: Info };
const COR: Record<TipoToast, string> = { ok: "text-emerald-600", erro: "text-red-600", aviso: "text-amber-600", info: "text-sky-600" };

/** Pilha de avisos no canto inferior direito (montada uma vez no layout raiz). Some sozinha; parar o mouse em cima segura. */
export function Toaster() {
  const [itens, definirItens] = React.useState<Item[]>([]);
  const contador = React.useRef(0);
  const timers = React.useRef(new Map<number, number>());

  const fechar = React.useCallback((id: number) => {
    definirItens((a) => a.filter((i) => i.id !== id));
    const t = timers.current.get(id);
    if (t) window.clearTimeout(t);
    timers.current.delete(id);
  }, []);
  const agendar = React.useCallback(
    (id: number) => {
      const t = timers.current.get(id);
      if (t) window.clearTimeout(t);
      timers.current.set(id, window.setTimeout(() => fechar(id), DURACAO));
    },
    [fechar]
  );

  React.useEffect(() => {
    const aoAvisar = (ev: Event) => {
      const d = (ev as CustomEvent<DetalheToast>).detail;
      const id = ++contador.current;
      definirItens((a) => [...a.slice(-3), { ...d, id }]);
      agendar(id);
    };
    const ativos = timers.current;
    window.addEventListener(EVENTO_TOAST, aoAvisar);
    return () => {
      window.removeEventListener(EVENTO_TOAST, aoAvisar);
      ativos.forEach((t) => window.clearTimeout(t));
    };
  }, [agendar]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[120] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 print:hidden" aria-live="polite">
      {itens.map((i) => {
        const Icone = ICONE[i.tipo];
        return (
          <div
            key={i.id}
            role={i.tipo === "erro" ? "alert" : "status"}
            onMouseEnter={() => {
              const t = timers.current.get(i.id);
              if (t) window.clearTimeout(t);
            }}
            onMouseLeave={() => agendar(i.id)}
            className="toast-item pointer-events-auto flex items-start gap-2.5 rounded-[0.875rem] border border-slate-200 bg-white px-3.5 py-3 text-sm text-cataguases-marinho shadow-lg"
          >
            <Icone className={cn("mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0", COR[i.tipo])} />
            <p className="min-w-0 flex-1 break-words leading-snug">{i.mensagem}</p>
            <button type="button" onClick={() => fechar(i.id)} aria-label="Fechar aviso" className="-m-1 rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-cataguases-marinho">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/** Texto de sucesso que não aparece no lugar: dispara o toast com o mesmo texto (usado por `Mensagem tipo="ok"`). */
export function AvisoOk({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const t = ref.current?.textContent;
    if (t) toast("ok", t);
  }, [children]);
  return <span ref={ref} hidden>{children}</span>;
}
