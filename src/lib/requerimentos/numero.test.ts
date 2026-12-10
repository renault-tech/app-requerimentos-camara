import { describe, expect, it } from "vitest";
import { compararNumeros, normalizarNumero } from "./numero";

describe("normalizarNumero", () => {
  it("padroniza para NNN-AAAA", () => {
    expect(normalizarNumero("1/2026", "2026-12-01")).toEqual({ ok: true, numero: "001-2026" });
    expect(normalizarNumero(" 002 - 2027 ", "2026-12-01")).toEqual({ ok: true, numero: "002-2027" });
    expect(normalizarNumero("45-2026", "2026-12-01")).toEqual({ ok: true, numero: "045-2026" });
  });
  it("sem ano usa o ano do recebimento", () => {
    expect(normalizarNumero("7", "2027-01-05")).toEqual({ ok: true, numero: "007-2027" });
  });
  it("recusa lixo e zero", () => {
    expect(normalizarNumero("abc", "2026-01-01").ok).toBe(false);
    expect(normalizarNumero("0-2026", "2026-01-01").ok).toBe(false);
  });
});

describe("compararNumeros", () => {
  it("ordena por ano e depois por número", () => {
    const l = ["001-2027", "150-2026", "002-2026"].sort(compararNumeros);
    expect(l).toEqual(["002-2026", "150-2026", "001-2027"]);
  });
});
