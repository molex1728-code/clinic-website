// Stand-in for Cloudflare's runtime module, aliased only when the app is built for Netlify.
// Base44 hosting runs this code on a Cloudflare Worker, where the real module exists; Netlify
// Functions do not have it, so the two imports Base44's error reporting uses are provided here.
export const env = {};

export function waitUntil(promise) {
  Promise.resolve(promise).catch(() => {});
}