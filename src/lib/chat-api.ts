export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

export async function sendMessage(message: string, history: ChatMessage[] = []): Promise<string> {
  const r = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history: history.slice(-12).map((m) => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text.slice(0, 4000) })),
    }),
  });
  const d = await r.json().catch(() => null);
  if (!r.ok || !d?.reply) throw new Error(d?.error || 'No pude responder en este momento.');
  return d.reply;
}
