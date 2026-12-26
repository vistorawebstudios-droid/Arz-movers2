// Cloudflare Worker: secure proxy to any OpenAI-compatible API.
// Variables: AI_API_KEY (secret), AI_URL (.../v1/chat/completions), AI_MODEL, ALLOWED_ORIGIN
const SYSTEM = "You are ARZ AI Moving Assistant for ARZ Movers, UAE (all seven emirates). Help with moving questions; ask property size, from, to, date and packing. Never confirm prices, insurance limits or availability. Indicative AED before VAT: studio 600-1200, 1BR 900-1800, 2BR 1400-2800, 3BR 2000-4000, villa 3500+, office 4000-12000. For a human: WhatsApp +971563462777.";
export default {
  async fetch(req, env) {
    const h = { "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN, "Access-Control-Allow-Headers": "Content-Type" };
    const out = (b, s = 200) => Response.json(b, { status: s, headers: h });
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    if (req.method !== "POST" || req.headers.get("Origin") !== env.ALLOWED_ORIGIN) return out({ error: "Forbidden" }, 403);
    try {
      const messages = (await req.json()).messages.slice(-12)
        .filter(m => ["user", "assistant"].includes(m.role))
        .map(m => ({ role: m.role, content: String(m.content).slice(0, 800) }));
      const r = await fetch(env.AI_URL, { method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.AI_API_KEY}` },
        body: JSON.stringify({ model: env.AI_MODEL, messages: [{ role: "system", content: SYSTEM }, ...messages] }) });
      if (!r.ok) return out({ error: "Upstream" }, 502);
      return out({ reply: (await r.json()).choices[0].message.content });
    } catch { return out({ error: "Bad request" }, 400); }
  }
};
