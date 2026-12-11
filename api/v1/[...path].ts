// Relais serveur (Vercel) : le navigateur appelle /api/v1/<nom>, ce relais ajoute la clé X-API-Key
// (variable d'environnement SERVEUR, jamais exposée au navigateur) puis interroge l'API NyangonQuant.
const ALLOWED = new Set(["market", "indicators", "top20", "history"]); // lecture seule, liste blanche

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function GET(request: Request): Promise<Response> {
  const name = new URL(request.url).pathname.replace(/^\/api\/v1\//, "").replace(/\/$/, "");
  if (!ALLOWED.has(name)) return json({ success: false, error: "not_found" }, 404);

  const base = process.env.NYANGONQUANT_API_URL;
  const key = process.env.NYANGONQUANT_API_KEY;
  if (!base || !key) return json({ success: false, error: "server_not_configured" }, 500);

  try {
    const upstream = await fetch(`${base.replace(/\/$/, "")}/v1/${name}`, {
      headers: { "X-API-Key": key, Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) return json({ success: false, error: `upstream_${upstream.status}` }, 502);
    return new Response(await upstream.text(), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        // Cache partagé : protège l'API contre les requêtes abusives
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
      },
    });
  } catch {
    return json({ success: false, error: "upstream_unreachable" }, 502);
  }
}
