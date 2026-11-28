/* ZYNTRA Worker entry point.
   Cloudflare Workers serves the static files from dist/ first automatically;
   every request that does NOT match a static file (i.e. /api/*) comes here.
   It simply forwards to the same API handler used by the Pages layout
   (functions/api/[[path]].js), so the backend logic stays 100% identical. */
import { onRequest } from "./functions/api/[[path]].js";

export default {
  async fetch(request, env, ctx) {
    return onRequest({
      request,
      env,
      params: {},
      data: {},
      waitUntil: (p) => ctx.waitUntil(p),
      next: () => env.ASSETS.fetch(request),
    });
  },
};
