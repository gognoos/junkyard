export default {
  async fetch(request) {
    const url = new URL(request.url);
    const h = { "content-type": "text/plain; charset=utf-8" };
    const p = url.pathname.replace(/\/+$/, "") || "/";
    if (p === "/") return new Response("Claude test worker is up.\nTry /folder1/ and /folder2/\n", { headers: h });
    if (p === "/folder1") return new Response("Hello from folder1 (claude-test)\n", { headers: h });
    if (p === "/folder2") return new Response("Hello from folder2 (claude-test)\n", { headers: h });
    if (p === "/robots.txt") return new Response("User-agent: *\nAllow: /\n", { headers: h });
    return new Response("Not found\n", { status: 404, headers: h });
  }
};
