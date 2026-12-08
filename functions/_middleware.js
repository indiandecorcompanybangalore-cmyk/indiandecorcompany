export async function onRequest(context) {
  const url = new URL(context.request.url);
  const hostname = url.hostname.toLowerCase();
  const protocol = url.protocol.toLowerCase();

  const isWww = hostname === 'www.indiandecorcompany.in';
  const isHttp = protocol === 'http:';

  // Check if pathname should have trailing slash (exclude assets, api, files with extensions)
  const isAsset = url.pathname.includes('.') || url.pathname.startsWith('/assets/');
  const needsTrailingSlash = !isAsset && !url.pathname.endsWith('/');

  // Legacy URL redirects. Handled here because requests that run through this
  // middleware do not reliably pick up rules from public/_redirects.
  const LEGACY_REDIRECTS = {
    '/blog/best-modular-kitchen-designs-bangalore': '/services/modular-kitchen/',
    '/projects/minimalist-luxury-penthouse-indiranagar-bangalore': '/projects/penthouse-interior-indiranagar-bangalore/',
    '/projects/artisanal-bistro-lounge-koramangala-bangalore': '/projects/boutique-cafe-koramangala-bangalore/',
    '/projects/executive-3-bhk-residence-sarjapur-bangalore': '/projects/',
    '/projects/executive-residence-bellandur-bangalore': '/projects/',
    '/shop/dining-furniture/round-coffee-table': '/shop/sofas-seating/round-coffee-table/',
  };
  const legacyKey = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '').toLowerCase() : url.pathname;
  if (LEGACY_REDIRECTS[legacyKey]) {
    return Response.redirect(new URL(LEGACY_REDIRECTS[legacyKey] + url.search, 'https://indiandecorcompany.in').toString(), 301);
  }

  let normalizedPath = url.pathname;
  if (needsTrailingSlash) {
    normalizedPath += '/';
  }

  // 301 Permanent Redirect to canonical apex HTTPS with trailing slash
  // Single-hop consolidation of protocol, www, and trailing slash while preserving query params
  if (isWww || isHttp || (hostname === 'indiandecorcompany.in' && needsTrailingSlash)) {
    const destination = new URL(normalizedPath + url.search, 'https://indiandecorcompany.in');
    return Response.redirect(destination.toString(), 301);
  }

  return context.next();
}
