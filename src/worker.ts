/**
 * Edge middleware for bigballs.ooo static assets.
 * Canonical host is https://bigballs.ooo — permanently redirect www (and other
 * non-canonical hosts) so Google does not treat them as alternate pages.
 */
const CANONICAL_HOST = 'bigballs.ooo';

interface Env {
  ASSETS: Fetcher;
}

function isCanonicalHost(hostname: string): boolean {
  return hostname === CANONICAL_HOST || hostname === 'localhost' || hostname === '127.0.0.1';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 301 www (and any other non-canonical host) → apex, preserve path + query
    if (!isCanonicalHost(url.hostname)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
