/**
 * Chamado uma vez por dia pelo Vercel (vercel.json) para o Supabase gratuito
 * não pausar por falta de uso. Não lê dados: visitantes não têm acesso à
 * tabela, então a resposta esperada do banco é "permissão negada" (42501).
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return Response.json({ ativo: false, motivo: "nuvem não configurada" }, { status: 503 });
  try {
    const res = await fetch(`${url}/rest/v1/records?select=id&limit=1`, {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const body = await res.json().catch(() => null);
    const ativo = res.ok || body?.code === "42501";
    return Response.json({ ativo }, { status: ativo ? 200 : 502 });
  } catch {
    return Response.json({ ativo: false, motivo: "banco fora do ar" }, { status: 502 });
  }
}
