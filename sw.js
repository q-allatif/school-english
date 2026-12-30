/* Works without the internet: the page and the child's grade are kept, pictures and sounds as they are used. */
const V = "se-1", SHELL = ["./", "style.css", "app.js", "d/words.json", "logo.svg", "manifest.webmanifest", "icon-192.png", "f/plex-400-arabic.woff2", "f/plex-700-arabic.woff2", "f/plex-400-latin.woff2", "f/plex-700-latin.woff2", "f/andika-400-latin.woff2", "f/andika-700-latin.woff2", "f/ruqaa-700-arabic.woff2", "f/archivo-800-latin.woff2"];
addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("se-") && x !== V && x !== "se-media").map((x) => caches.delete(x)))).then(() => clients.claim())));
addEventListener("message", (e) => { if (e.data && e.data.keep) e.waitUntil(caches.open("se-media").then(async (c) => { for (const u of e.data.keep) if (!(await c.match(u))) await c.add(u).catch(() => {}); })); });
const put = async (cache, req, res) => { if (res.ok && res.status === 200) await (await caches.open(cache)).put(req, res); };
addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url), base = new URL("./", location).pathname;
  if (r.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith(base)) return;
  const p = u.pathname.slice(base.length);
  if (/^[is]\//.test(p)) { // pictures and sounds never change under one name
    e.respondWith(caches.match(u.href).then(async (hit) => {
      const res = hit || (await fetch(u.href)); if (!hit) e.waitUntil(put("se-media", u.href, res.clone()));
      const range = r.headers.get("range"); if (!range || !res.ok) return res; // iPhones ask for sound in pieces
      const b = await res.arrayBuffer(), m = /bytes=(\d+)-(\d*)/.exec(range), a = +m[1], z = m[2] ? Math.min(+m[2], b.byteLength - 1) : b.byteLength - 1;
      return new Response(b.slice(a, z + 1), { status: 206, headers: { "content-type": "audio/mpeg", "content-range": `bytes ${a}-${z}/${b.byteLength}`, "content-length": z - a + 1, "accept-ranges": "bytes" } });
    })); return;
  }
  // Everything else: what is kept is shown at once, and a newer copy is fetched for the next visit.
  const key = p === "" || r.mode === "navigate" ? new URL("./", location).href : u.origin + u.pathname;
  e.respondWith(caches.match(key).then((hit) => {
    const net = fetch(key, { cache: "no-cache" }).then((res) => { e.waitUntil(put(V, key, res.clone())); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; } return net;
  }));
});
