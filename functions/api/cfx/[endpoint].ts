
import { servers } from '../../../src/data/servers';
import { isAllowedEndpoint, parseCfxPayload } from '../../../src/lib/cfx';

interface Context {
  request: Request;
  params: { endpoint?: string };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': status === 200 ? 'public, max-age=30, s-maxage=30' : 'no-store',
    },
  });

export function onRequestOptions(): Response {
  return new Response(null, {
    status: 204,
    headers: { Allow: 'GET, OPTIONS', 'Cache-Control': 'no-store' },
  });
}

export async function onRequestGet(context: Context): Promise<Response> {
  const allowlist = servers.map((server) => server.endpoint);
  if (!isAllowedEndpoint(context.params.endpoint, allowlist)) {
    return json({ error: 'Server tidak ditemukan.' }, 404);
  }
  try {
    const upstream = await fetch(
      `https://frontend.cfx-services.net/api/servers/single/${context.params.endpoint}`,
      { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/json' } },
    );
    if (!upstream.ok) return json({ error: 'Data server belum tersedia.' }, 502);
    const data = parseCfxPayload(await upstream.json());
    if (!data) return json({ error: 'Data server belum tersedia.' }, 502);
    return json(data);
  } catch {
    return json({ error: 'Data server belum tersedia.' }, 502);
  }
}

export function onRequest(): Response {
  return new Response(JSON.stringify({ error: 'Method tidak diizinkan.' }), {
    status: 405,
    headers: { Allow: 'GET, OPTIONS', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
