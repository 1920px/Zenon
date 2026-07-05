/**
 * CFX API proxy — Cloudflare Pages Function
 *
 * Proxies requests to frontend.cfx-services.net to avoid CORS issues
 * when called from the browser on a custom domain.
 */

// @ts-expect-error - Cloudflare Workers runtime
export async function onRequest(context) {
  const { request, params } = context;
  const endpoint = params.endpoint;

  if (!endpoint) {
    return new Response(JSON.stringify({ error: 'Missing endpoint' }), {
      status: 400,
      headers: corsHeaders(),
    });
  }

  try {
    const res = await fetch(
      `https://frontend.cfx-services.net/api/servers/single/${endpoint}`,
      { signal: AbortSignal.timeout(8000) },
    );

    if (!res.ok) {
      return new Response(JSON.stringify({ error: `CFX API error: ${res.status}` }), {
        status: res.status,
        headers: corsHeaders(),
      });
    }

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        ...corsHeaders(),
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=30',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 502,
      headers: corsHeaders(),
    });
  }
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}
