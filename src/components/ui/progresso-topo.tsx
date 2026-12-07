"use client";

import { Loader2 } from "lucide-react";

/** Barra de progresso no alto à direita (leitura de documento, OCR, geração de PDF). `valor` 0–100; sem `valor` fica indeterminada. */
export function ProgressoTopo({ rotulo, valor }: { rotulo: string; valor?: number }) {
  const pct = valor == null ? null : Math.max(0, Math.min(100, Math.round(valor)));
  return (
    <div role="status" aria-live="polite" className="fixed right-4 top-20 z-[110] w-[min(20rem,calc(100vw-2rem))] rounded-[0.875rem] border border-slate-200 bg-white px-3.5 py-3 shadow-lg print:hidden">
      <div className="flex items-center gap-2 text-sm font-medium text-cataguases-marinho">
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[color:var(--modulo-tinta)] motion-reduce:animate-none" aria-hidden />
        <span className="min-w-0 flex-1 truncate">{rotulo}</span>
        {pct != null && <span className="tabular-nums text-slate-600">{pct}%</span>}
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct ?? undefined}>
        <div className={pct == null ? "progresso-indef h-full w-1/3 rounded-full bg-[color:var(--modulo)]" : "h-full rounded-full bg-[color:var(--modulo)] transition-[width] duration-300 ease-out"} style={pct == null ? undefined : { width: `${pct}%` }} />
      </div>
    </div>
  );
}
