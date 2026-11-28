/** O que está ligado neste deploy. Quem decide é o servidor (`ONLINE_ENABLED`). */
export interface Features {
  /** Salas multijogador ("Criar sala", "Entrar", link de convite). */
  online: boolean;
}

/** Sem resposta do servidor (offline, hospedagem só de estáticos, erro): só o solo. */
export const OFFLINE: Features = { online: false };

/**
 * Pergunta ao servidor o que está ligado. Nunca falha e nunca prende a abertura: qualquer
 * problema (rede, timeout, JSON estranho) cai no modo solo, que funciona sem servidor.
 */
export async function loadFeatures(timeoutMs = 2500): Promise<Features> {
  try {
    const res = await fetch('/api/config', {
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return OFFLINE;
    const body = (await res.json()) as Partial<Features> | null;
    return { online: body?.online === true };
  } catch {
    return OFFLINE;
  }
}
