/**
 * Número do requerimento: sempre "NNN-AAAA" (ex.: 001-2026). A numeração recomeça
 * a cada ano, então o ano faz parte do número e a unicidade do banco já vale por ano.
 */

export type NumeroNormalizado = { ok: true; numero: string } | { ok: false; erro: string };

/** Aceita "1", "001", "1/2026", "001-2026", "001 - 2026". Sem ano, usa o ano da data de recebimento. */
export function normalizarNumero(entrada: string, recebidoEm: string): NumeroNormalizado {
  const texto = entrada.trim();
  const m = texto.match(/^(\d{1,6})\s*(?:[-/]\s*(\d{4}))?$/);
  if (!m) {
    return { ok: false, erro: "Número inválido. Use o formato 001-2026 (número e ano)." };
  }
  const anoRecebido = /^\d{4}/.test(recebidoEm) ? recebidoEm.slice(0, 4) : null;
  const ano = m[2] ?? anoRecebido;
  if (!ano) return { ok: false, erro: "Informe o ano do requerimento (ex.: 001-2026)." };
  const n = String(Number(m[1]));
  if (n === "0") return { ok: false, erro: "O número do requerimento precisa ser maior que zero." };
  return { ok: true, numero: `${n.padStart(3, "0")}-${ano}` };
}

/** Ano e número como inteiros, para ordenar (ano primeiro). Texto fora do padrão vai para o fim. */
export function chaveDoNumero(numero: string): [number, number] {
  const m = numero.match(/^(\d+)-(\d{4})$/);
  if (!m) return [Number.MAX_SAFE_INTEGER, 0];
  return [Number(m[2]), Number(m[1])];
}

export function compararNumeros(a: string, b: string): number {
  const [anoA, nA] = chaveDoNumero(a);
  const [anoB, nB] = chaveDoNumero(b);
  return anoA - anoB || nA - nB || a.localeCompare(b, "pt-BR", { numeric: true });
}
