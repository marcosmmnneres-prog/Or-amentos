/** Traduz erros do Supabase / conexão para mensagens que o usuário entende. */
export function friendlyError(e: unknown): string {
  const msg = (e as { message?: string } | null)?.message || "";
  if (/failed to fetch|networkerror|load failed|fetch failed/i.test(msg)) {
    return typeof navigator !== "undefined" && !navigator.onLine
      ? "Você está sem internet. Seus dados continuam salvos neste aparelho."
      : "A nuvem está fora do ar (o banco pode estar pausado). Seus dados continuam salvos neste aparelho.";
  }
  if (/invalid login credentials/i.test(msg)) return "E-mail ou senha incorretos.";
  if (/email not confirmed/i.test(msg)) return "Confirme sua conta pelo link enviado ao seu e-mail.";
  if (/already registered/i.test(msg)) return "Este e-mail já tem conta. Use a opção Entrar.";
  if (/rate limit|only request this after/i.test(msg)) return "Muitas tentativas. Aguarde um pouco e tente de novo.";
  return msg || "Não foi possível concluir. Tente de novo.";
}
