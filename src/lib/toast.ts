/** Avisos curtos (toast) no canto inferior direito. Qualquer código de cliente chama `toast("ok", "Salvo.")`; o `<Toaster />` do layout raiz mostra. */
export type TipoToast = "ok" | "erro" | "aviso" | "info";
export type DetalheToast = { tipo: TipoToast; mensagem: string };
export const EVENTO_TOAST = "plataforma-toast";

export function toast(tipo: TipoToast, mensagem: string) {
  if (typeof window === "undefined" || !mensagem.trim()) return;
  window.dispatchEvent(new CustomEvent<DetalheToast>(EVENTO_TOAST, { detail: { tipo, mensagem: mensagem.trim() } }));
}
