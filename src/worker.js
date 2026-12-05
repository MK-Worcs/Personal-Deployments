// Matthew Kenny — personal site + admin panel (Cloudflare Worker, KV binding "SITE", secret "ADMIN_PASSWORD")
import ADMIN_HTML from "./admin.html";
import ICONS from "./icons.js";

const DEFAULT_CONTENT = {
  site: {
    title: "Matthew Kenny | Volunteer, Droitwich Spa",
    description: "Matthew Kenny is a young volunteer from Droitwich Spa, Worcestershire, and the youngest ever winner of the Wychavon District Council Community Star Award.",
    url: "",
    keywords: "Matthew Kenny, Droitwich Spa, volunteer, Wychavon, Community Star Award, Worcestershire",
    placename: "Droitwich Spa",
    region: "GB-WOR",
    county: "Worcestershire",
    country: "GB",
    lat: "52.2669",
    lng: "-2.1533",
    accent: "#2f5d50",
    iconVersion: "1"
  },
  person: {
    name: "Matthew Kenny",
    jobTitle: "Community volunteer",
    description: "Young volunteer from Droitwich Spa who leads local projects including youth mentoring, neighbourhood clean-ups and support for local events."
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Volunteering", href: "#groups" },
    { label: "News", href: "#news" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    eyebrow: "Droitwich Spa · Worcestershire",
    heading: "Matthew Kenny",
    lede: "Young volunteer and youngest ever winner of the Wychavon District Council Community Star Award.",
    buttonText: "About me",
    buttonLink: "#about",
    interval: 6
  },
  photos: [],
  about: {
    heading: "About",
    paragraphs: [
      "I'm a volunteer from Droitwich Spa who leads local projects that make community life stronger, from youth mentoring and neighbourhood clean-ups to supporting events across the town.",
      "I was proud to become the youngest ever winner of the Wychavon District Council Community Star Award."
    ],
    award: { label: "Award", title: "Community Star Award", subtitle: "Wychavon District Council · youngest ever winner" }
  },
  groups: {
    show: true,
    heading: "Where I volunteer",
    items: [
      { name: "Droitwich Cycling, Walking & Wheeling Group", url: "https://droitwich-cycling-walking-wheeling.co.uk/", description: "" },
      { name: "The Feeding Trust", url: "https://www.feedingtrust.org", description: "" },
      { name: "Droitwich Royal British Legion", url: "https://branches.britishlegion.org.uk/branches/droitwich-branch", description: "" },
      { name: "Worcestershire Royal British Legion", url: "https://counties.britishlegion.org.uk/counties/worcestershire", description: "" },
      { name: "Worcestershire Youth Cabinet", url: "https://www.worcestershire.gov.uk/council-services/council-and-democracy/about-county-council/worcestershire-youth-cabinet", description: "" }
    ]
  },
  news: {
    show: true,
    heading: "Latest news",
    items: [
      { title: "Droitwich Rotary Club Officially Chartered", url: "https://matthewkenny.site/2026/07/19/drc-chartered/", date: "2026-07-19", summary: "" },
      { title: "Carrying the Standard on Armed Forces Day, Droitwich Spa", url: "https://matthewkenny.site/2026/06/27/carrying-the-standard-on-armed-forces-day-droitwich-spa/", date: "2026-06-27", summary: "" },
      { title: "Why I will never ride a bike without a helmet again!", url: "https://matthewkenny.site/2026/06/26/why-i-will-never-ride-a-bike-without-a-helmet-again/", date: "2026-06-26", summary: "" }
    ]
  },
  faq: {
    show: true,
    heading: "Frequently asked questions",
    items: [
      { q: "Who is Matthew Kenny?", a: "Matthew Kenny is a young volunteer from Droitwich Spa, Worcestershire, who leads local community projects including youth mentoring, neighbourhood clean-ups and support for local events." },
      { q: "What award has Matthew Kenny won?", a: "Matthew is the youngest ever winner of the Wychavon District Council Community Star Award." },
      { q: "Which groups does Matthew Kenny volunteer with?", a: "Matthew volunteers with the Droitwich Cycling, Walking & Wheeling Group, The Feeding Trust, the Droitwich and Worcestershire Royal British Legion, and the Worcestershire Youth Cabinet." },
      { q: "How can I contact Matthew Kenny?", a: "To collaborate, invite Matthew to speak, or talk about a local project in Droitwich Spa or Wychavon, message him on Instagram or Facebook." }
    ]
  },
  contact: {
    show: true,
    heading: "Get in touch",
    text: "Want to collaborate, invite me to speak, or talk about a local project in Droitwich Spa or Wychavon? Message me on social media.",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/kettle3_/" },
      { label: "Facebook", url: "https://www.facebook.com/matthewjk12344/" }
    ]
  },
  footer: { text: "Matthew Kenny", privacyUrl: "/privacy-policy" },
  privacy: {
    title: "Privacy Policy",
    updated: "2026-12-05",
    intro: "This policy explains what information this website collects when you visit it, why, and what your rights are. In short: there are no forms, no visitor accounts, no advertising and no tracking or analytics cookies, and I never sell anyone's information.",
    sections: [
      { heading: "Who I am", body: "This website is run by Matthew Kenny, a volunteer based in Droitwich Spa, Worcestershire. I am responsible for (the \"data controller\" of) any personal information collected through this website.\n\nIf you have a question about this policy or your information, please contact me using the links in the \"How to contact me\" section below." },
      { heading: "Information collected when you visit", body: "This website is hosted by Cloudflare. When you visit, Cloudflare automatically processes technical information so it can deliver the pages to you and protect the site from attacks and abuse. This includes:\n\n- your IP address\n- your browser and device type\n- the pages you request, and the date and time\n\nCloudflare may keep this information in short-term logs for security and reliability. I do not use it to identify you, build a profile of you, or track you across other websites.\n\nThe website's text styles (fonts) are loaded from Google Fonts. To do this, your browser connects to Google's servers, which means Google receives your IP address." },
      { heading: "Cookies", body: "This website does not use any cookies for visitors. There are no advertising, analytics or tracking cookies.\n\nThe only cookie is a sign-in cookie for the private editing area of the site, which only I use. It is strictly necessary for that area to work and expires after 7 days." },
      { heading: "Security of the editing area", body: "If someone tries to sign in to the private editing area and gets the password wrong, the IP address used is stored for up to 15 minutes. This is only to block attempts to guess the password, and it is deleted automatically." },
      { heading: "Photos", body: "This website shows photos from my volunteering and community events. If you appear in a photo and would like it removed, please contact me and I will remove it as quickly as I can. You do not need to give a reason." },
      { heading: "If you contact me", body: "If you message me on Instagram or Facebook, your message is handled by that platform under its own privacy policy. I use your message and details only to reply to you and to deal with what you have asked about. I will not add you to any mailing list or share your details with anyone else without your permission." },
      { heading: "Links to other websites", body: "This website links to other websites, including the groups I volunteer with, news articles and social media. Those websites have their own privacy policies, and I am not responsible for how they use your information. Please check their policies when you visit them." },
      { heading: "Legal basis for using your information", body: "Under UK data protection law (the UK GDPR and the Data Protection Act 2018), I rely on legitimate interests to process the limited information described above: running a secure, working website and sharing my community work. You have the right to object to this at any time." },
      { heading: "Where your information is processed", body: "Cloudflare and Google operate worldwide, so some technical information may be processed outside the UK. Where this happens, it is protected by the safeguards that UK data protection law requires." },
      { heading: "How long information is kept", body: "- Cloudflare's technical logs: kept for short periods under Cloudflare's own policies\n- Failed sign-in records: up to 15 minutes\n- Messages you send me: only as long as needed to deal with your enquiry" },
      { heading: "Your rights", body: "You have the right to:\n\n- ask what information I hold about you and get a copy\n- ask me to correct information that is wrong\n- ask me to delete your information\n- object to, or ask me to limit, how I use your information\n\nTo use any of these rights, contact me. If you are unhappy with how I have handled your information, you can complain to the Information Commissioner's Office (ICO) at ico.org.uk." },
      { heading: "How to contact me", body: "You can contact me about privacy, or ask for a photo to be removed, by messaging me on Instagram or Facebook. The links are in the \"Get in touch\" section of my home page." },
      { heading: "Changes to this policy", body: "I may update this policy from time to time, for example if the website changes. The date at the top shows when it was last updated." }
    ]
  },
  updatedAt: "2026-12-05T21:00:00Z"
};

/* ---------- helpers ---------- */
const enc = new TextEncoder();
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = (u) => { u = String(u ?? "").trim(); return /^(https?:|mailto:|tel:|\/|#)/i.test(u) ? u : "#"; };
const safeColour = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#2f5d50");
const isExternal = (u) => /^https?:/i.test(u);
const ext = (u) => (isExternal(u) ? ' target="_blank" rel="noopener"' : "");
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function merge(base, over) {
  if (Array.isArray(base) || typeof base !== "object" || base === null) return over === undefined ? base : over;
  const out = { ...base };
  for (const k of Object.keys(over || {})) out[k] = k in base ? merge(base[k], over[k]) : over[k];
  return out;
}

async function getContent(env) {
  const stored = await env.SITE.get("content", "json");
  return stored ? merge(DEFAULT_CONTENT, stored) : structuredClone(DEFAULT_CONTENT);
}

const baseUrl = (c, req) => {
  let u = String(c.site.url || "").trim();
  if (!u) return new URL(req.url).origin;
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  try { return new URL(u).origin; } catch { return new URL(req.url).origin; }
};

/* ---------- auth ---------- */
async function hmacKey(env) {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode("mk-session:" + env.ADMIN_PASSWORD));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function makeSession(env) {
  const exp = String(Date.now() + 7 * 864e5);
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(exp));
  return exp + "." + b64url(sig);
}
async function checkSession(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)mk_admin=([^;]+)/);
  if (!m) return false;
  const [exp, sig] = m[1].split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expect = b64url(await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(exp)));
  return timingEq(expect, sig);
}
function timingEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function sha(s) { return b64url(await crypto.subtle.digest("SHA-256", enc.encode(s))); }

/* ---------- API ---------- */
async function api(req, env, url) {
  const p = url.pathname;
  const configured = !!env.ADMIN_PASSWORD;

  if (p === "/api/session") return json({ configured, authed: await checkSession(req, env) });

  if (p === "/api/login" && req.method === "POST") {
    if (!configured) return json({ error: "Admin password has not been set up yet." }, 503);
    const ip = req.headers.get("cf-connecting-ip") || "unknown";
    const rlKey = "rl:" + ip;
    const tries = Number((await env.SITE.get(rlKey)) || 0);
    if (tries >= 8) return json({ error: "Too many attempts. Try again in 15 minutes." }, 429);
    let body = {};
    try { body = await req.json(); } catch {}
    const ok = timingEq(await sha(String(body.password || "")), await sha(env.ADMIN_PASSWORD));
    if (!ok) {
      await env.SITE.put(rlKey, String(tries + 1), { expirationTtl: 900 });
      return json({ error: "Wrong password." }, 401);
    }
    const token = await makeSession(env);
    return json({ ok: true }, 200, { "set-cookie": `mk_admin=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800` });
  }

  if (p === "/api/logout" && req.method === "POST")
    return json({ ok: true }, 200, { "set-cookie": "mk_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0" });

  if (!(await checkSession(req, env))) return json({ error: "Please sign in." }, 401);
  if (req.method !== "GET" && req.headers.get("x-admin") !== "1") return json({ error: "Bad request." }, 400);

  if (p === "/api/content" && req.method === "GET") return json(await getContent(env));

  if (p === "/api/content" && req.method === "PUT") {
    const text = await req.text();
    if (text.length > 500_000) return json({ error: "Content too large." }, 413);
    let data;
    try { data = JSON.parse(text); } catch { return json({ error: "Invalid JSON." }, 400); }
    if (!data || typeof data !== "object" || Array.isArray(data)) return json({ error: "Invalid content." }, 400);
    data.updatedAt = new Date().toISOString();
    await env.SITE.put("content", JSON.stringify(data));
    return json({ ok: true, updatedAt: data.updatedAt });
  }

  if (p === "/api/photos" && req.method === "POST") {
    const type = (req.headers.get("content-type") || "").split(";")[0];
    if (!/^image\/(webp|jpeg|png)$/.test(type)) return json({ error: "Use a JPG, PNG or WebP image." }, 415);
    const buf = await req.arrayBuffer();
    if (buf.byteLength > 15 * 1024 * 1024) return json({ error: "Image is too large (15 MB max)." }, 413);
    const id = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join("");
    await env.SITE.put("img:" + id, buf, { metadata: { type } });
    return json({ id });
  }

  const del = p.match(/^\/api\/photos\/([a-f0-9]{16})$/);
  if (del && req.method === "DELETE") { await env.SITE.delete("img:" + del[1]); return json({ ok: true }); }

  if (p === "/api/icon" && req.method === "POST") {
    const size = url.searchParams.get("size");
    const type = (req.headers.get("content-type") || "").split(";")[0];
    if (!["32", "192", "512"].includes(size) || !/^image\/(png|jpeg)$/.test(type)) return json({ error: "Bad icon." }, 400);
    await env.SITE.put("img:icon-" + size, await req.arrayBuffer(), { metadata: { type } });
    return json({ ok: true });
  }

  return json({ error: "Not found." }, 404);
}

/* ---------- images ---------- */
async function image(env, key, immutable) {
  let { value, metadata } = await env.SITE.getWithMetadata(key, { type: "arrayBuffer", cacheTtl: immutable ? 86400 : 300 });
  const fallback = ICONS[key.replace("img:", "")];
  if (!value && fallback) { value = Uint8Array.from(atob(fallback), (c) => c.charCodeAt(0)); metadata = { type: "image/png" }; }
  if (!value) return new Response("Not found", { status: 404 });
  return new Response(value, {
    headers: {
      "content-type": metadata?.type || "image/png",
      "cache-control": immutable ? "public, max-age=31536000, immutable" : "public, max-age=3600"
    }
  });
}

/* ---------- SEO / AEO / GEO files ---------- */
function jsonLd(c, base) {
  const personId = base + "/#person";
  const sameAs = (c.contact.links || []).map((l) => l.url).filter(isExternal);
  const graph = [
    { "@type": "WebSite", "@id": base + "/#website", url: base + "/", name: c.person.name, description: c.site.description, inLanguage: "en-GB", publisher: { "@id": personId } },
    {
      "@type": "ProfilePage", "@id": base + "/#profile", url: base + "/", name: c.site.title, inLanguage: "en-GB",
      isPartOf: { "@id": base + "/#website" }, mainEntity: { "@id": personId }, dateModified: c.updatedAt
    },
    {
      "@type": "Person", "@id": personId, name: c.person.name, url: base + "/", description: c.person.description,
      jobTitle: c.person.jobTitle || undefined,
      image: base + "/icon-512.jpg?v=" + encodeURIComponent(c.site.iconVersion),
      homeLocation: {
        "@type": "Place", name: c.site.placename,
        address: { "@type": "PostalAddress", addressLocality: c.site.placename, addressRegion: c.site.county, addressCountry: c.site.country },
        geo: c.site.lat && c.site.lng ? { "@type": "GeoCoordinates", latitude: Number(c.site.lat), longitude: Number(c.site.lng) } : undefined
      },
      award: c.about.award?.title ? [[c.about.award.title, c.about.award.subtitle].filter(Boolean).join(" — ")] : undefined,
      memberOf: (c.groups.items || []).map((g) => ({ "@type": "Organization", name: g.name, url: isExternal(g.url) ? g.url : undefined })),
      sameAs: sameAs.length ? sameAs : undefined
    }
  ];
  if (c.faq.show && c.faq.items?.length)
    graph.push({
      "@type": "FAQPage", "@id": base + "/#faq", mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
    });
  if (c.news.show && c.news.items?.length)
    graph.push({
      "@type": "ItemList", "@id": base + "/#news", name: c.news.heading,
      itemListElement: c.news.items.map((n, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "Article", headline: n.title, url: safeUrl(n.url), datePublished: n.date || undefined, author: { "@id": personId } }
      }))
    });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function llmsTxt(c, base) {
  const L = [];
  L.push(`# ${c.person.name}`, "", `> ${c.site.description}`, "");
  L.push("## About", "", ...(c.about.paragraphs || []).map((p) => p + "\n"));
  if (c.about.award?.title) L.push("## Award", "", `- ${c.about.award.title}${c.about.award.subtitle ? " — " + c.about.award.subtitle : ""}`, "");
  L.push("## Location", "", `${c.site.placename}, ${c.site.county}, United Kingdom`, "");
  if (c.groups.show) L.push(`## ${c.groups.heading}`, "", ...c.groups.items.map((g) => `- [${g.name}](${g.url})${g.description ? ": " + g.description : ""}`), "");
  if (c.news.show) L.push(`## ${c.news.heading}`, "", ...c.news.items.map((n) => `- [${n.title}](${n.url})${n.date ? " (" + n.date + ")" : ""}${n.summary ? ": " + n.summary : ""}`), "");
  if (c.faq.show) L.push(`## ${c.faq.heading}`, "", ...c.faq.items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));
  if (c.contact.show) L.push(`## ${c.contact.heading}`, "", c.contact.text, "", ...c.contact.links.map((l) => `- [${l.label}](${l.url})`), "");
  L.push("## Site", "", `- [Home](${base}/)`, `- [Privacy policy](${base}/privacy-policy)`, `- [Sitemap](${base}/sitemap.xml)`, "");
  return L.join("\n");
}

const robotsTxt = (base) => `# Search engines and AI assistants are welcome
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${base}/sitemap.xml
`;

const sitemap = (c, base) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${esc(base)}/</loc>
    <lastmod>${esc(c.updatedAt.slice(0, 10))}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>${(c.photos || []).map((p) => `
    <image:image><image:loc>${esc(base)}/img/${esc(p.id)}</image:loc></image:image>`).join("")}
  </url>
  <url><loc>${esc(base)}/privacy-policy</loc><lastmod>${esc(String(c.privacy?.updated || c.updatedAt.slice(0, 10)))}</lastmod></url>
  <url><loc>${esc(base)}/llms.txt</loc><lastmod>${esc(c.updatedAt.slice(0, 10))}</lastmod></url>
</urlset>`;

const manifest = (c) => JSON.stringify({
  name: c.person.name, short_name: c.person.name.split(" ")[0], start_url: "/", display: "standalone",
  background_color: "#f6f3ee", theme_color: safeColour(c.site.accent),
  icons: [{ src: "/icon-192.png?v=" + c.site.iconVersion, sizes: "192x192", type: "image/png" }]
});

/* ---------- page ---------- */
const CSS = (accent) => `:root{--ink:#1c1f1d;--muted:#5b625e;--paper:#f6f3ee;--card:#fff;--accent:${accent};--gold:#b8893b;--r:14px}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,system-ui,sans-serif;color:var(--ink);background:var(--paper);line-height:1.6}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:600;line-height:1.15}
a{color:var(--accent)}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:99;background:#fff;padding:8px 12px}
.topbar{position:fixed;inset:0 0 auto 0;z-index:20;display:flex;align-items:center;justify-content:space-between;padding:16px clamp(20px,5vw,56px);color:#fff;background:linear-gradient(rgba(0,0,0,.45),transparent);transition:background .3s,color .3s,box-shadow .3s}
.topbar.solid{background:rgba(246,243,238,.96);color:var(--ink);box-shadow:0 1px 0 rgba(0,0,0,.08);backdrop-filter:blur(8px)}
.brand{display:flex;align-items:center;gap:10px;font-family:Fraunces,serif;font-size:1.2rem;font-weight:600;color:inherit;text-decoration:none}
.brand img{width:34px;height:34px;border-radius:50%}
.topbar nav{display:flex;gap:26px}.topbar nav a{color:inherit;text-decoration:none;font-weight:500;font-size:.95rem}
.topbar nav a:hover{text-decoration:underline;text-underline-offset:4px}
.menu-btn{display:none;background:none;border:0;color:inherit;font-size:1.5rem;cursor:pointer}
.hero{position:relative;height:92vh;min-height:520px;overflow:hidden;background:#1f2a26;color:#fff}
.slides,.slide{position:absolute;inset:0;margin:0}
.slide{opacity:0;transition:opacity 1.2s ease}
.slide img{width:100%;height:100%;object-fit:cover;transform:scale(1.06);transition:transform 7s ease-out}
.slide.active{opacity:1}.slide.active img{transform:scale(1)}
.slide figcaption{position:absolute;right:24px;bottom:64px;font-size:.85rem;opacity:.85;max-width:40ch;text-align:right}
.hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.6),rgba(0,0,0,.2) 55%,transparent),linear-gradient(transparent 60%,rgba(0,0,0,.45))}
.hero-text{position:absolute;left:clamp(20px,7vw,96px);bottom:18vh;max-width:640px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.8rem;opacity:.85;margin:0 0 10px}
.hero h1{font-size:clamp(2.8rem,7vw,5.2rem);margin:0 0 14px}
.lede{font-size:clamp(1.05rem,2vw,1.3rem);margin:0 0 26px;opacity:.95}
.nav-btn{position:absolute;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.25);color:#fff;font-size:1.8rem;line-height:1;cursor:pointer}
.nav-btn:hover{background:rgba(0,0,0,.5)}.prev{left:18px}.next{right:18px}
.dots{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);display:flex;gap:10px}
.dots button{width:10px;height:10px;border-radius:5px;border:0;padding:0;background:rgba(255,255,255,.45);cursor:pointer;transition:width .3s}
.dots button.active{background:#fff;width:28px}
.pause{position:absolute;bottom:20px;right:22px;background:none;border:0;color:#fff;opacity:.75;cursor:pointer}
.button{display:inline-block;padding:12px 22px;border-radius:999px;background:var(--accent);color:#fff;text-decoration:none;font-weight:600}
.button:hover{filter:brightness(1.1)}.button.light{background:#fff;color:var(--ink)}
main{max-width:1100px;margin:0 auto;padding:0 clamp(20px,5vw,40px)}
.block{padding:84px 0 20px}.block h2{font-size:clamp(1.8rem,3.5vw,2.4rem);margin:0 0 22px}
.block p{color:var(--muted);font-size:1.08rem;max-width:660px}
.about{display:grid;grid-template-columns:1.6fr 1fr;gap:48px;align-items:center}
.award{background:var(--card);border-radius:var(--r);padding:30px;border-top:4px solid var(--gold);box-shadow:0 10px 30px rgba(0,0,0,.06);display:flex;flex-direction:column;gap:6px}
.award-label{text-transform:uppercase;letter-spacing:.12em;font-size:.75rem;color:var(--gold);font-weight:600}
.award strong{font-family:Fraunces,serif;font-size:1.5rem}.award span:last-child{color:var(--muted)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px;padding:0;margin:0;list-style:none}
.card{background:var(--card);border-radius:var(--r);padding:24px;text-decoration:none;color:var(--ink);display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:150px;height:100%;box-shadow:0 1px 0 rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s}
.card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(0,0,0,.08)}
.card h3{margin:0;font-size:1.15rem}.card p{margin:0;font-size:.95rem}.card .go{color:var(--accent);font-weight:600;font-size:.9rem}
.news{list-style:none;padding:0;margin:0;border-top:1px solid rgba(0,0,0,.1)}
.news li{border-bottom:1px solid rgba(0,0,0,.1);padding:18px 0}
.news a{font-family:Fraunces,serif;font-size:1.25rem;color:var(--ink);text-decoration:none}.news a:hover{color:var(--accent)}
.news time{display:block;color:var(--muted);font-size:.85rem;margin-top:4px}.news p{margin:6px 0 0;font-size:1rem}
.faq details{background:var(--card);border-radius:var(--r);padding:18px 22px;margin-bottom:12px}
.faq summary{cursor:pointer;font-weight:600;font-size:1.05rem}.faq details p{margin:12px 0 0}
.contact{text-align:center;padding-bottom:84px}.contact p{margin-left:auto;margin-right:auto}
.socials{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
footer{background:#1f2a26;color:#cfd6d2;text-align:center;padding:26px;font-size:.9rem}footer a{color:#fff}
@media(max-width:760px){.menu-btn{display:block}.topbar nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;gap:0;background:var(--paper)}.topbar nav.open{display:flex}.topbar nav a{color:var(--ink);padding:14px 24px;border-top:1px solid rgba(0,0,0,.08)}.about{grid-template-columns:1fr}.nav-btn{display:none}.hero-text{bottom:14vh;right:20px}.slide figcaption{display:none}}
@media(prefers-reduced-motion:reduce){.slide,.slide img{transition:opacity .4s;transform:none!important}html{scroll-behavior:auto}}
`;

const privacyHref = (c) => { const u = String(c.footer.privacyUrl || "").trim(); return !u || /matthewkenny\.site\/privacy-policy/.test(u) ? "/privacy-policy" : u; };

function render(c, base) {
  const accent = safeColour(c.site.accent);
  const v = encodeURIComponent(c.site.iconVersion);
  const photos = c.photos || [];
  const first = photos[0];
  const ogImage = first ? `${base}/img/${first.id}` : `${base}/icon-512.jpg?v=${v}`;
  const fmtDate = (d) => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch { return d; } };

  const slides = photos.length
    ? photos.map((p, i) => `<figure class="slide${i ? "" : " active"}"><img src="/img/${esc(p.id)}" alt="${esc(p.alt)}"${p.w ? ` width="${+p.w}" height="${+p.h}"` : ""} ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")
    : ["#2f5d50,#1f2a26", "#b8893b,#5a3f1c", "#3d5a80,#1b2a3a"].map((g, i) => `<figure class="slide placeholder${i ? "" : " active"}" style="background:linear-gradient(135deg,${g})"></figure>`).join("");
  const count = photos.length || 3;

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.site.title)}</title>
<meta name="description" content="${esc(c.site.description)}">
<meta name="keywords" content="${esc(c.site.keywords)}">
<meta name="author" content="${esc(c.person.name)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${esc(base)}/">
<link rel="alternate" type="text/plain" title="LLM summary" href="${esc(base)}/llms.txt">
<meta name="geo.region" content="${esc(c.site.region)}">
<meta name="geo.placename" content="${esc(c.site.placename)}">
${c.site.lat && c.site.lng ? `<meta name="geo.position" content="${esc(c.site.lat)};${esc(c.site.lng)}">\n<meta name="ICBM" content="${esc(c.site.lat)}, ${esc(c.site.lng)}">` : ""}
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${esc(c.person.name)}">
<meta property="og:title" content="${esc(c.site.title)}">
<meta property="og:description" content="${esc(c.site.description)}">
<meta property="og:url" content="${esc(base)}/">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:locale" content="en_GB">
<meta property="profile:first_name" content="${esc(c.person.name.split(" ")[0])}">
<meta property="profile:last_name" content="${esc(c.person.name.split(" ").slice(1).join(" "))}">
<meta name="twitter:card" content="${first ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${esc(c.site.title)}">
<meta name="twitter:description" content="${esc(c.site.description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<meta name="theme-color" content="${accent}">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=${v}">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=${v}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${v}">
<link rel="manifest" href="/manifest.webmanifest">
${first ? `<link rel="preload" as="image" href="/img/${esc(first.id)}" fetchpriority="high">` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${jsonLd(c, base)}</script>
<style>
${CSS(accent)}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
  <a class="brand" href="#top"><img src="/favicon-32.png?v=${v}" alt="" width="34" height="34">${esc(c.person.name)}</a>
  <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav">&#9776;</button>
  <nav id="nav" aria-label="Main">${(c.nav || []).map((n) => `<a href="${esc(safeUrl(n.href))}">${esc(n.label)}</a>`).join("")}</nav>
</header>

<section class="hero" id="top" aria-roledescription="carousel" aria-label="Photo slideshow">
  <div class="slides" id="slides">${slides}</div>
  <div class="hero-shade"></div>
  <div class="hero-text">
    <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
    <h1>${esc(c.hero.heading)}</h1>
    <p class="lede">${esc(c.hero.lede)}</p>
    ${c.hero.buttonText ? `<a class="button light" href="${esc(safeUrl(c.hero.buttonLink))}">${esc(c.hero.buttonText)}</a>` : ""}
  </div>
  ${count > 1 ? `<button class="nav-btn prev" id="prev" aria-label="Previous photo">&#8249;</button>
  <button class="nav-btn next" id="next" aria-label="Next photo">&#8250;</button>
  <div class="dots" id="dots">${Array.from({ length: count }, (_, i) => `<button aria-label="Show photo ${i + 1}"${i ? "" : ' class="active"'}></button>`).join("")}</div>
  <button class="pause" id="pause" aria-label="Pause slideshow">&#10074;&#10074;</button>` : ""}
</section>

<main id="main">
  <section id="about" class="block about" aria-labelledby="about-h">
    <div>
      <h2 id="about-h">${esc(c.about.heading)}</h2>
      ${(c.about.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
    </div>
    ${c.about.award?.title ? `<aside class="award" aria-label="Award">
      <span class="award-label">${esc(c.about.award.label)}</span>
      <strong>${esc(c.about.award.title)}</strong>
      <span>${esc(c.about.award.subtitle)}</span>
    </aside>` : ""}
  </section>

  ${c.groups.show ? `<section id="groups" class="block" aria-labelledby="groups-h">
    <h2 id="groups-h">${esc(c.groups.heading)}</h2>
    <ul class="cards">${c.groups.items.map((g) => `<li><a class="card" href="${esc(safeUrl(g.url))}"${ext(g.url)}><h3>${esc(g.name)}</h3>${g.description ? `<p>${esc(g.description)}</p>` : ""}<span class="go">Visit &rarr;</span></a></li>`).join("")}</ul>
  </section>` : ""}

  ${c.news.show ? `<section id="news" class="block" aria-labelledby="news-h">
    <h2 id="news-h">${esc(c.news.heading)}</h2>
    <ul class="news">${c.news.items.map((n) => `<li><article><a href="${esc(safeUrl(n.url))}"${ext(n.url)}>${esc(n.title)}</a>${n.date ? `<time datetime="${esc(n.date)}">${esc(fmtDate(n.date))}</time>` : ""}${n.summary ? `<p>${esc(n.summary)}</p>` : ""}</article></li>`).join("")}</ul>
  </section>` : ""}

  ${c.faq.show ? `<section id="faq" class="block faq" aria-labelledby="faq-h">
    <h2 id="faq-h">${esc(c.faq.heading)}</h2>
    ${c.faq.items.map((f, i) => `<details${i ? "" : " open"}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
  </section>` : ""}

  ${c.contact.show ? `<section id="contact" class="block contact" aria-labelledby="contact-h">
    <h2 id="contact-h">${esc(c.contact.heading)}</h2>
    <p>${esc(c.contact.text)}</p>
    <div class="socials">${c.contact.links.map((l) => `<a class="button" rel="me noopener" target="_blank" href="${esc(safeUrl(l.url))}">${esc(l.label)}</a>`).join("")}</div>
  </section>` : ""}
</main>

<footer>
  <p>&copy; ${new Date().getFullYear()} ${esc(c.footer.text)} · <a href="${esc(safeUrl(privacyHref(c)))}">Privacy Policy</a></p>
</footer>

<script>
(function(){
  var slides=[].slice.call(document.querySelectorAll('.slide')),dots=[].slice.call(document.querySelectorAll('#dots button')),cur=0,t=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,ms=${Math.max(2, Number(c.hero.interval) || 6) * 1000};
  function go(i){slides[cur].classList.remove('active');dots[cur]&&dots[cur].classList.remove('active');cur=(i+slides.length)%slides.length;slides[cur].classList.add('active');dots[cur]&&dots[cur].classList.add('active')}
  function restart(){clearInterval(t);if(!paused&&slides.length>1)t=setInterval(function(){go(cur+1)},ms)}
  if(slides.length>1){
    document.getElementById('prev').onclick=function(){go(cur-1);restart()};
    document.getElementById('next').onclick=function(){go(cur+1);restart()};
    dots.forEach(function(d,i){d.onclick=function(){go(i);restart()}});
    var pb=document.getElementById('pause');
    function setPb(){pb.innerHTML=paused?'&#9654;':'&#10074;&#10074;';pb.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')}
    pb.onclick=function(){paused=!paused;setPb();restart()};setPb();
    var x0=null,hero=document.getElementById('top');
    hero.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){go(cur+(dx<0?1:-1));restart()}x0=null});
    restart();
  }
  var bar=document.querySelector('.topbar'),heroEl=document.getElementById('top');
  function onScroll(){bar.classList.toggle('solid',scrollY>heroEl.offsetHeight-80)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  var nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
  mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('open'))};
  nav.onclick=function(e){if(e.target.tagName==='A')nav.classList.remove('open')};
})();
</script>
</body>
</html>`;
}

/* ---------- privacy policy page ---------- */
function fmtBody(text) {
  return String(text || "").split(/\n{2,}/).map((block) => {
    const lines = block.split("\n").filter((l) => l.trim());
    if (lines.length && lines.every((l) => /^\s*[-•]\s+/.test(l)))
      return "<ul>" + lines.map((l) => "<li>" + esc(l.replace(/^\s*[-•]\s+/, "")) + "</li>").join("") + "</ul>";
    return "<p>" + lines.map(esc).join("<br>") + "</p>";
  }).join("");
}
function renderPrivacy(c, base) {
  const accent = safeColour(c.site.accent);
  const v = encodeURIComponent(c.site.iconVersion);
  const pv = c.privacy || {};
  const title = `${pv.title || "Privacy Policy"} | ${c.person.name}`;
  const desc = pv.intro ? String(pv.intro).slice(0, 155) : `Privacy policy for ${c.person.name}'s website.`;
  const fmtDate = (d) => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch { return d; } };
  const nav = (c.nav || []).map((n) => { const h = String(n.href || ""); return `<a href="${esc(safeUrl(h.startsWith("#") ? "/" + h : h))}">${esc(n.label)}</a>`; }).join("");
  const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: pv.title || "Privacy Policy", url: base + "/privacy-policy", inLanguage: "en-GB",
    dateModified: pv.updated || undefined, isPartOf: { "@id": base + "/#website" }, about: { "@id": base + "/#person" } }).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${esc(base)}/privacy-policy">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(base)}/privacy-policy">
<meta property="og:locale" content="en_GB">
<meta name="theme-color" content="${accent}">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=${v}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${v}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${ld}</script>
<style>
${CSS(accent)}
.legal{max-width:760px;padding-top:120px;padding-bottom:80px}
.legal h1{font-size:clamp(2.2rem,5vw,3.2rem);margin:0 0 8px}
.legal .updated{color:var(--muted);margin:0 0 28px;font-size:.95rem}
.legal .intro{font-size:1.15rem;color:var(--ink)}
.legal h2{font-size:1.45rem;margin:40px 0 10px}
.legal p,.legal li{color:var(--muted);font-size:1.05rem}
.legal ul{padding-left:1.3em}.legal li{margin:4px 0}
.legal .back{display:inline-block;margin-top:40px}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar solid">
  <a class="brand" href="/"><img src="/favicon-32.png?v=${v}" alt="" width="34" height="34">${esc(c.person.name)}</a>
  <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav">&#9776;</button>
  <nav id="nav" aria-label="Main">${nav}</nav>
</header>
<main id="main" class="legal">
  <h1>${esc(pv.title || "Privacy Policy")}</h1>
  ${pv.updated ? `<p class="updated">Last updated: <time datetime="${esc(pv.updated)}">${esc(fmtDate(pv.updated))}</time></p>` : ""}
  ${pv.intro ? `<p class="intro">${esc(pv.intro)}</p>` : ""}
  ${(pv.sections || []).map((sct) => `<section><h2>${esc(sct.heading)}</h2>${fmtBody(sct.body)}</section>`).join("")}
  <a class="button back" href="/">&larr; Back to home</a>
</main>
<footer>
  <p>&copy; ${new Date().getFullYear()} ${esc(c.footer.text)}</p>
</footer>
<script>
(function(){var nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('open'))};})();
</script>
</body>
</html>`;
}

/* ---------- router ---------- */
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      if (p.startsWith("/api/")) return await api(req, env, url);

      if (p === "/admin" || p === "/admin/")
        return new Response(ADMIN_HTML, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "x-frame-options": "DENY", ...SEC }
        });

      const img = p.match(/^\/img\/([a-f0-9]{16})$/);
      if (img) return await image(env, "img:" + img[1], true);
      if (p === "/favicon.ico" || p === "/favicon-32.png") return await image(env, "img:icon-32", false);
      if (p === "/icon-192.png" || p === "/apple-touch-icon.png") return await image(env, "img:icon-192", false);
      if (p === "/icon-512.jpg") {
        const big = await image(env, "img:icon-512", false);
        return big.status === 404 ? await image(env, "img:icon-192", false) : big;
      }

      if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405 });

      const c = await getContent(env);
      const base = baseUrl(c, req);
      const text = (body, type) => new Response(body, { headers: { "content-type": type, "cache-control": "public, max-age=300", ...SEC } });

      if (p === "/robots.txt") return text(robotsTxt(base), "text/plain; charset=utf-8");
      if (p === "/sitemap.xml") return text(sitemap(c, base), "application/xml; charset=utf-8");
      if (p === "/llms.txt" || p === "/llms-full.txt") return text(llmsTxt(c, base), "text/plain; charset=utf-8");
      if (p === "/manifest.webmanifest") return text(manifest(c), "application/manifest+json");

      if (p === "/privacy-policy" || p === "/privacy-policy/" || p === "/privacy")
        return new Response(renderPrivacy(c, base), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", ...SEC } });

      if (p === "/" || p === "/index.html")
        return new Response(render(c, base), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60", ...SEC } });

      return new Response(`<!DOCTYPE html><meta charset="utf-8"><title>Page not found</title><meta name="robots" content="noindex"><p style="font-family:sans-serif;padding:40px">Page not found. <a href="/">Go to the home page</a>.</p>`,
        { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
    } catch (e) {
      return new Response("Something went wrong.", { status: 500 });
    }
  }
};
