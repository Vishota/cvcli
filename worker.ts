/*
 * Edge entry for the static-assets Worker. `run_worker_first` in
 * wrangler.jsonc routes every request through here, so the site can answer
 * on exactly one canonical origin: plain HTTP to the custom domain gets a
 * permanent redirect, everything else is served from the built assets.
 * Local dev stays on http://localhost — the host guard skips it.
 */
interface Env {
  ASSETS: { fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> }
}

const CANONICAL_HOST = 'cv.vishota.com'

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    // SEO: http and https both answering 200 look like duplicate origins;
    // a 301 collapses them into one.
    if (url.protocol === 'http:' && url.hostname === CANONICAL_HOST) {
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
