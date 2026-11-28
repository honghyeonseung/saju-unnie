// Forwards Gemini API calls from the saju-unnie site to Google.
// Only reachable through the site's service binding (no public URL), and only to Google's Gemini API.
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/v1beta/models')) return new Response('not found', { status: 404 });
    const target = 'https://generativelanguage.googleapis.com' + url.pathname + url.search;
    const headers = new Headers();
    for (const k of ['x-goog-api-key', 'content-type']) { const v = request.headers.get(k); if (v) headers.set(k, v); }
    const res = await fetch(target, { method: request.method, headers, body: request.method === 'GET' ? undefined : request.body });
    const out = new Response(res.body, res);
    out.headers.set('x-relay-colo', (request.cf && request.cf.colo) || '');
    return out;
  },
};
