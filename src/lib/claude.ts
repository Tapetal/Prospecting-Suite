// src/lib/claude.ts
// Calls the local Express proxy (server.js) which forwards to Google Gemini.
// Gemini has a free tier — get your key at https://aistudio.google.com/app/apikey

export async function callClaude(prompt: string, maxTokens = 1200): Promise<string> {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, maxTokens }),
  });
  if (!res.ok) throw new Error(`Proxy error: ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return (data.text as string).trim();
}
