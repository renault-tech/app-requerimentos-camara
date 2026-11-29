import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { envPublico } from "@/lib/env";

/** Prefixos de rota que exigem sessão autenticada. */
const PREFIXOS_PROTEGIDOS = ["/dashboard", "/requerimentos", "/configuracoes", "/conta"];

/**
 * Renova a sessão do Supabase a cada requisição e aplica o redirecionamento
 * básico: sem sessão em rota protegida vai para /login; com sessão em
 * /login vai para /dashboard.
 */
export async function atualizarSessao(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const env = envPublico();
  const supabase = createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // getClaims() confere a assinatura do token localmente (chaves públicas do projeto, em cache) e só vai ao servidor
  // de login quando o token precisa ser renovado; getUser() fazia essa ida em TODA requisição (navegação, clique,
  // Server Action). Com chave simétrica (HS256), o próprio getClaims cai para getUser: nunca fica menos seguro.
  const { data: dadosToken } = await supabase.auth.getClaims();
  const user = dadosToken?.claims?.sub ? { id: dadosToken.claims.sub } : null;

  const { pathname } = request.nextUrl;
  const rotaProtegida = PREFIXOS_PROTEGIDOS.some((prefixo) => pathname.startsWith(prefixo));

  if (!user && rotaProtegida) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("proximo", pathname);
    return NextResponse.redirect(url);
  }

  if (user && pathname === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
