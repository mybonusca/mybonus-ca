// 301 production pages.dev and tools subdomain to canonical mybonus.ca.
// tools.mybonus.ca/<path> -> https://mybonus.ca/tools/<path> (root -> /tools/),
// preserving path and query. Exact-host match only, so preview deployments
// (<hash>.mybonus-ca.pages.dev) and the custom domain are untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "mybonus-ca.pages.dev") {
    url.protocol = "https:";
    url.hostname = "mybonus.ca";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  if (url.hostname === "tools.mybonus.ca") {
    const path = url.pathname === "/" ? "/tools/" :
      (url.pathname.startsWith("/tools/") || url.pathname === "/tools" ? url.pathname : "/tools" + url.pathname);
    return Response.redirect("https://mybonus.ca" + path + url.search, 301);
  }
  return context.next();
}
