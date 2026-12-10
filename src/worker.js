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
    alternateName: "Matty Kenny",
    jobTitle: "Community volunteer",
    description: "Young volunteer from Droitwich Spa who leads local projects including youth mentoring, neighbourhood clean-ups and support for local events."
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Press", href: "/press" },
    { label: "Volunteering", href: "/volunteering" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" }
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
  press: {
    show: true,
    heading: "In the press",
    items: [
      { title: "Matty becomes Wychavon's youngest Community Star", publisher: "Wychavon District Council", url: "https://www.wychavon.gov.uk/news-and-alerts/matty-becomes-wychavons-youngest-community-star", date: "" },
      { title: "'Exceptional' Droitwich teen Matty named youngest community star", publisher: "The Droitwich Standard", url: "https://droitwichstandard.co.uk/?p=93766", date: "" }
    ]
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
const altNames = (c) => String(c.person.alternateName || "").split(",").map((x) => x.trim()).filter(Boolean);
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
async function api(req, env, url, ctx) {
  const later = (paths) => ctx?.waitUntil?.(pingIndexNow(env, req, paths));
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
    later(["/", "/blog", "/privacy-policy", "/llms.txt"]);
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

  if (p === "/api/posts" && req.method === "GET") return json(await getIndex(env));
  if (p === "/api/posts" && req.method === "POST") {
    let body; try { body = await req.json(); } catch { return json({ error: "Invalid post." }, 400); }
    if (!body?.post || typeof body.post !== "object") return json({ error: "Invalid post." }, 400);
    if (JSON.stringify(body.post).length > 900_000) return json({ error: "Post is too long." }, 413);
    const saved = await savePost(env, body.post, body.oldSlug || null);
    if (saved.published) later([`/blog/${saved.slug}`, "/blog", "/"]);
    return json(saved);
  }
  const ps = p.match(/^\/api\/posts\/([a-z0-9-]{1,90})$/);
  if (ps && req.method === "GET") {
    const post = await env.SITE.get("post:" + ps[1], "json");
    return post ? json(post) : json({ error: "Post not found." }, 404);
  }
  if (ps && req.method === "DELETE") {
    await env.SITE.delete("post:" + ps[1]);
    await putIndex(env, (await getIndex(env)).filter((x) => x.slug !== ps[1]));
    later([`/blog/${ps[1]}`, "/blog", "/"]);
    return json({ ok: true });
  }
  if (p === "/api/import/list" && req.method === "POST") {
    const { site } = await req.json().catch(() => ({}));
    try { return json(await wpList(cleanSite(site))); } catch (e) { return json({ error: e.message }, 502); }
  }
  if (p === "/api/import/post" && req.method === "POST") {
    const { site, id } = await req.json().catch(() => ({}));
    try { const post = await wpImport(env, cleanSite(site), Number(id)); later([`/blog/${post.slug}`, "/blog", "/"]); return json({ slug: post.slug, title: post.title }); }
    catch (e) { return json({ error: e.message }, 502); }
  }

  return json({ error: "Not found." }, 404);
}

/* ---------- IndexNow (tells Bing & others when pages change) ---------- */
async function indexNowKey(env) {
  let k = await env.SITE.get("indexnow-key");
  if (!k) { k = randId() + randId(); await env.SITE.put("indexnow-key", k); }
  return k;
}
async function pingIndexNow(env, req, paths) {
  try {
    const c = await getContent(env);
    const base = baseUrl(c, req);
    const host = new URL(base).host;
    if (/workers\.dev$|localhost|127\.0\.0\.1/.test(host)) return;
    const key = await indexNowKey(env);
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: `${base}/${key}.txt`, urlList: [...new Set(paths)].map((x) => base + x) })
    });
  } catch {}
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
      alternateName: altNames(c).length ? altNames(c) : undefined,
      subjectOf: c.press?.show && c.press.items?.length ? c.press.items.filter((x) => isExternal(x.url)).map((x) => ({ "@type": "NewsArticle", headline: x.title, url: x.url,
        publisher: x.publisher ? { "@type": "Organization", name: x.publisher } : undefined, datePublished: x.date || undefined })) : undefined,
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
  if (false)
    graph.push({
      "@type": "FAQPage", "@id": base + "/#faq", mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
    });
  if (c.news.show && c.blog?.length)
    graph.push({
      "@type": "ItemList", "@id": base + "/#news", name: c.news.heading,
      itemListElement: c.blog.slice(0, 3).map((n, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "BlogPosting", headline: n.title, url: `${base}/blog/${n.slug}`, datePublished: n.date || undefined, author: { "@id": personId } }
      }))
    });
  else if (c.news.show && c.news.items?.length)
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
  if (altNames(c).length) L.push("## Also known as", "", altNames(c).join(", "), "");
  if (c.press?.show && c.press.items?.length) L.push(`## ${c.press.heading}`, "", ...c.press.items.map((x) => `- [${x.title}](${x.url})${x.publisher ? " — " + x.publisher : ""}${x.date ? " (" + x.date + ")" : ""}`), "");
  L.push("## Location", "", `${c.site.placename}, ${c.site.county}, United Kingdom`, "");
  if (c.groups.show) L.push(`## ${c.groups.heading}`, "", ...c.groups.items.map((g) => `- [${g.name}](${g.url})${g.description ? ": " + g.description : ""}`), "");
  if (c.blog?.length) L.push("## Blog posts", "", ...c.blog.map((n) => `- [${n.title}](${base}/blog/${n.slug}) (${n.date})${n.excerpt ? ": " + n.excerpt : ""}`), "");
  else if (c.news.show) L.push(`## ${c.news.heading}`, "", ...c.news.items.map((n) => `- [${n.title}](${n.url})${n.date ? " (" + n.date + ")" : ""}${n.summary ? ": " + n.summary : ""}`), "");
  if (c.faq.show) L.push(`## ${c.faq.heading}`, "", ...c.faq.items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));
  if (c.contact.show) L.push(`## ${c.contact.heading}`, "", c.contact.text, "", ...c.contact.links.map((l) => `- [${l.label}](${l.url})`), "");
  L.push("## Site", "", `- [Home](${base}/)`, `- [About](${base}/about)`, `- [Press](${base}/press)`, `- [Volunteering](${base}/volunteering)`, `- [FAQ](${base}/faq)`, `- [Contact](${base}/contact)`, `- [Blog](${base}/blog)`, `- [Blog RSS feed](${base}/blog/feed.xml)`, `- [Privacy policy](${base}/privacy-policy)`, `- [Sitemap](${base}/sitemap.xml)`, "");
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
${["/about", "/press", "/volunteering", "/faq", "/contact"].filter((x) => PAGE_SHOWN(c)[x]).map((x) => `  <url><loc>${esc(base)}${x}</loc><lastmod>${esc(c.updatedAt.slice(0, 10))}</lastmod><priority>${x === "/about" ? "0.9" : "0.7"}</priority></url>`).join("\n")}
  <url><loc>${esc(base)}/blog</loc><lastmod>${esc(String((c.blog?.[0]?.updated || c.updatedAt).slice(0, 10)))}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>${(c.blog || []).map((b) => `
  <url><loc>${esc(base)}/blog/${esc(b.slug)}</loc><lastmod>${esc(String(b.updated || b.date).slice(0, 10))}</lastmod>${b.cover ? `<image:image><image:loc>${esc(base)}/img/${esc(b.cover)}</image:loc></image:image>` : ""}</url>`).join("")}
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
.topbar nav a[aria-current]{text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}
.more-link{display:inline-block;margin-top:18px;font-weight:600;text-decoration:none}
.page-intro{color:var(--muted);font-size:1.1rem;margin:0 0 36px;max-width:680px}
.press{list-style:none;padding:0;margin:0;display:grid;gap:12px}
.press a{display:block;background:var(--card);border-radius:var(--r);padding:18px 22px;text-decoration:none;color:var(--ink);border-left:4px solid var(--gold);box-shadow:0 1px 0 rgba(0,0,0,.06)}
.press a:hover{box-shadow:0 8px 22px rgba(0,0,0,.07)}.press .pub{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:4px}
.press strong{font-family:Fraunces,serif;font-size:1.15rem;font-weight:600}
.sec-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px}.sec-head .more{font-weight:600;text-decoration:none}
.posts{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px;list-style:none;padding:0;margin:0}
.post-card{display:flex;flex-direction:column;height:100%;background:var(--card);border-radius:var(--r);overflow:hidden;text-decoration:none;color:var(--ink);box-shadow:0 1px 0 rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s}
.post-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(0,0,0,.08)}
.post-card .thumb{aspect-ratio:16/9;background:linear-gradient(135deg,var(--accent),#1f2a26);overflow:hidden}
.post-card .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.post-card .txt{padding:20px 22px 24px}.post-card h3{margin:0 0 6px;font-size:1.25rem}
.post-card time{color:var(--muted);font-size:.85rem}.post-card p{margin:10px 0 0;font-size:.98rem;color:var(--muted)}
.faq details{background:var(--card);border-radius:var(--r);padding:18px 22px;margin-bottom:12px}
.faq summary{cursor:pointer;font-weight:600;font-size:1.05rem}.faq details p{margin:12px 0 0}
.contact{text-align:center;padding-bottom:84px}.contact p{margin-left:auto;margin-right:auto}
.socials{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
footer{background:#1f2a26;color:#cfd6d2;text-align:center;padding:26px;font-size:.9rem}footer a{color:#fff}
@media(max-width:760px){.menu-btn{display:block}.topbar nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;gap:0;background:var(--paper)}.topbar nav.open{display:flex}.topbar nav a{color:var(--ink);padding:14px 24px;border-top:1px solid rgba(0,0,0,.08)}.about{grid-template-columns:1fr}.nav-btn{display:none}.hero-text{bottom:14vh;right:20px}.slide figcaption{display:none}}
@media(prefers-reduced-motion:reduce){.slide,.slide img{transition:opacity .4s;transform:none!important}html{scroll-behavior:auto}}
`;

const HASH_TO_PAGE = { "#about": "/about", "#press": "/press", "#groups": "/volunteering", "#news": "/blog", "#faq": "/faq", "#contact": "/contact" };
const PAGE_SHOWN = (c) => ({ "/about": true, "/press": !!(c.press?.show && c.press.items?.length), "/volunteering": !!c.groups.show, "/faq": !!c.faq.show, "/contact": !!c.contact.show, "/blog": true });
const navItems = (c) => {
  const shown = PAGE_SHOWN(c);
  const n = (c.nav || []).map((x) => ({ ...x, href: HASH_TO_PAGE[String(x.href || "").trim()] || x.href })).filter((x) => shown[x.href] !== false);
  if (c.blog?.length && !n.some((x) => /^\/blog\/?$/.test(String(x.href || "")))) n.splice(Math.max(0, n.length - 1), 0, { label: "Blog", href: "/blog" });
  return n;
};
const navHtml = (c, current) => navItems(c).map((n) => { const h = String(n.href || ""); const href = h.startsWith("#") ? "/" + h : h;
  return `<a href="${esc(safeUrl(href))}"${current && href === current ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`; }).join("");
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
  <nav id="nav" aria-label="Main">${navHtml(c, "/")}</nav>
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
      ${(c.about.paragraphs || []).slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join("")}
      <a class="more-link" href="/about">More about me &rarr;</a>
    </div>
    ${secAward(c)}
  </section>

  ${c.news.show && c.blog?.length ? `<section id="news" class="block" aria-labelledby="news-h">
    <div class="sec-head"><h2 id="news-h">${esc(c.news.heading)}</h2><a href="/blog" class="more">All posts &rarr;</a></div>
    ${postCards(c.blog.slice(0, 3), fmtDate)}
  </section>` : c.news.show ? `<section id="news" class="block" aria-labelledby="news-h">
    <h2 id="news-h">${esc(c.news.heading)}</h2>
    <ul class="news">${c.news.items.map((n) => `<li><article><a href="${esc(safeUrl(n.url))}"${ext(n.url)}>${esc(n.title)}</a>${n.date ? `<time datetime="${esc(n.date)}">${esc(fmtDate(n.date))}</time>` : ""}${n.summary ? `<p>${esc(n.summary)}</p>` : ""}</article></li>`).join("")}</ul>
  </section>` : ""}

  ${c.press?.show && c.press.items?.length ? `<section id="press" class="block" aria-labelledby="press-h">
    <div class="sec-head"><h2 id="press-h">${esc(c.press.heading)}</h2>${c.press.items.length > 3 ? `<a href="/press" class="more">All coverage &rarr;</a>` : ""}</div>
    ${secPress(c, 3)}
  </section>` : ""}

  ${c.groups.show ? `<section id="groups" class="block" aria-labelledby="groups-h">
    <div class="sec-head"><h2 id="groups-h">${esc(c.groups.heading)}</h2><a href="/volunteering" class="more">See all &rarr;</a></div>
    ${secGroups(c, 3)}
  </section>` : ""}

  ${c.contact.show ? `<section id="contact" class="block contact" aria-labelledby="contact-h">
    <h2 id="contact-h">${esc(c.contact.heading)}</h2>
    ${secContact(c)}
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
  const nav = navHtml(c, "/privacy-policy");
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

/* ---------- blog: storage ---------- */
const randId = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join("");
const slugify = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&[a-z#0-9]+;/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "post";
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", pound: "£" };
const decodeEntities = (s) => String(s || "").replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (NAMED[e.toLowerCase()] ?? m));
const stripTags = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

async function getIndex(env) { return (await env.SITE.get("posts", "json")) || []; }
async function putIndex(env, idx) {
  idx.sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.updated).localeCompare(String(a.updated)));
  await env.SITE.put("posts", JSON.stringify(idx));
}
const metaOf = (p) => ({ slug: p.slug, title: p.title, date: p.date, excerpt: p.excerpt, cover: p.cover, coverAlt: p.coverAlt, published: p.published, updated: p.updated });

async function savePost(env, input, oldSlug) {
  const p = {
    title: String(input.title || "Untitled").slice(0, 200),
    slug: slugify(input.slug || input.title),
    date: /^\d{4}-\d{2}-\d{2}/.test(input.date || "") ? input.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    excerpt: String(input.excerpt || "").slice(0, 400),
    cover: /^[a-f0-9]{16}$/.test(input.cover || "") ? input.cover : "",
    coverAlt: String(input.coverAlt || "").slice(0, 300),
    body: sanitizeHtml(input.body || ""),
    published: input.published !== false,
    source: input.source ? String(input.source).slice(0, 500) : undefined,
    updated: new Date().toISOString()
  };
  if (!p.excerpt) {
    const t = decodeEntities(stripTags(p.body));
    p.excerpt = t.length > 180 ? t.slice(0, 180).replace(/\s+\S*$/, "").replace(/[\s….,;:]+$/, "") + "…" : t;
  }
  let idx = await getIndex(env);
  if (!oldSlug) { const base = p.slug; let n = 2; while (idx.some((x) => x.slug === p.slug)) p.slug = `${base}-${n++}`; }
  else if (oldSlug !== p.slug) {
    if (idx.some((x) => x.slug === p.slug)) { const base = p.slug; let n = 2; while (idx.some((x) => x.slug === p.slug)) p.slug = `${base}-${n++}`; }
    await env.SITE.delete("post:" + oldSlug);
    idx = idx.filter((x) => x.slug !== oldSlug);
  }
  idx = idx.filter((x) => x.slug !== p.slug);
  idx.push(metaOf(p));
  await env.SITE.put("post:" + p.slug, JSON.stringify(p));
  await putIndex(env, idx);
  return p;
}

/* ---------- blog: HTML sanitiser (allow-list) ---------- */
function youtubeId(value) {
  try {
    const u = new URL(value);
    if (!/^(www\\.)?(youtube\\.com|youtube-nocookie\\.com|m\\.youtube\\.com|youtu\\.be)$/i.test(u.hostname)) return "";
    let id = u.hostname.toLowerCase() === "youtu.be" ? u.pathname.slice(1) : u.searchParams.get("v") || u.pathname.match(/^\\/(?:embed|shorts|live)\\/([^/?]+)/)?.[1] || "";
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
  } catch { return ""; }
}
const ALLOWED_TAGS = { p: [], br: [], strong: [], b: [], em: [], i: [], u: [], s: [], h2: [], h3: [], h4: [], ul: [], ol: [], li: [], blockquote: [],
  a: ["href", "title"], img: ["src", "alt", "width", "height", "title"], figure: [], figcaption: [], hr: [], code: [], pre: [],
  table: [], thead: [], tbody: [], tr: [], th: [], td: [], sup: [], sub: [], span: [], iframe: ["src", "title", "loading", "allowfullscreen"] };
function sanitizeHtml(html) {
  html = String(html)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|object|embed|noscript|template|svg|math|form|select|textarea)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<iframe\b([^>]*)>(?:[\s\S]*?<\/iframe\s*>|)/gi, (whole, attrs) => {
      const src = (attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i) || []).slice(1).find(Boolean);
      const id = youtubeId(src || "");
      return id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allowfullscreen></iframe>` : "";
    });
  return html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)([^>]*)>|<|>/g, (m, tag, attrs) => {
    if (!tag) return m === "<" ? "&lt;" : "&gt;";
    let t = tag.toLowerCase();
    if (t === "h1") t = "h2";
    if (!(t in ALLOWED_TAGS)) return "";
    if (m[1] === "/") return ["br", "hr", "img"].includes(t) ? "" : `</${t}>`;
    const keep = [];
    for (const a of (attrs || "").matchAll(/([a-zA-Z][a-zA-Z0-9:-]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
      const name = a[1].toLowerCase(), val = (a[3] ?? a[4] ?? a[5] ?? "").trim();
      if (!ALLOWED_TAGS[t].includes(name)) continue;
      if ((name === "href" || name === "src") && !/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(val)) continue;
      if ((name === "width" || name === "height") && !/^\d{1,4}$/.test(val)) continue;
      keep.push(`${name}="${val.replace(/"/g, "&quot;").replace(/</g, "&lt;")}"`);
    }
    if (t === "a" && keep.some((k) => k.startsWith('href="http'))) keep.push('rel="noopener"');
    if (t === "img") { if (!keep.some((k) => k.startsWith("src="))) return ""; keep.push('loading="lazy"', 'decoding="async"'); }
    return `<${t}${keep.length ? " " + keep.join(" ") : ""}>`;
  });
}

/* ---------- blog: WordPress import ---------- */
function cleanSite(site) {
  let u = String(site || "").trim().replace(/\/+$/, "");
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  const url = new URL(u);
  if (url.protocol !== "https:") throw new Error("Use an https:// address.");
  return url.origin;
}
async function wpList(site) {
  const r = await fetch(`${site}/wp-json/wp/v2/posts?per_page=100&_fields=id,slug,date,title`, { headers: { accept: "application/json" } });
  if (!r.ok) throw new Error(`That site did not return its posts (error ${r.status}). Is it a WordPress site?`);
  return (await r.json()).map((p) => ({ id: p.id, slug: p.slug, date: String(p.date).slice(0, 10), title: decodeEntities(p.title?.rendered) }));
}
async function storeRemoteImage(env, src) {
  try {
    const r = await fetch(src);
    if (!r.ok) return null;
    const type = (r.headers.get("content-type") || "").split(";")[0];
    if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) return null;
    const buf = await r.arrayBuffer();
    if (buf.byteLength > 20 * 1024 * 1024) return null;
    const id = randId();
    await env.SITE.put("img:" + id, buf, { metadata: { type } });
    return id;
  } catch { return null; }
}
async function wpImport(env, site, id) {
  if (!Number.isInteger(id) || id <= 0) throw new Error("Bad post id.");
  const r = await fetch(`${site}/wp-json/wp/v2/posts/${id}?_embed`, { headers: { accept: "application/json" } });
  if (!r.ok) throw new Error(`Could not fetch post ${id} (error ${r.status}).`);
  const wp = await r.json();
  let html = String(wp.content?.rendered || "").replace(/\s(srcset|sizes)="[^"]*"/g, "");
  const srcs = [...new Set([...html.matchAll(/<img[^>]+?src="([^"]+)"/g)].map((m) => m[1]))].slice(0, 15);
  for (const src of srcs) {
    const nid = await storeRemoteImage(env, decodeEntities(src));
    if (nid) html = html.split(`"${src}"`).join(`"/img/${nid}"`);
  }
  const fm = wp._embedded?.["wp:featuredmedia"]?.[0];
  const cover = fm?.source_url ? await storeRemoteImage(env, fm.source_url) : null;
  let excerpt = decodeEntities(stripTags(wp.excerpt?.rendered));
  if (/\[(…|\.\.\.)\]\s*$/.test(excerpt)) excerpt = excerpt.replace(/\s*\[(…|\.\.\.)\]\s*$/, "").replace(/[\s….,;:]+$/, "") + "…";
  excerpt = excerpt.slice(0, 400);
  const existing = (await getIndex(env)).find((x) => x.slug === wp.slug);
  return savePost(env, {
    title: decodeEntities(wp.title?.rendered), slug: wp.slug, date: String(wp.date).slice(0, 10), excerpt,
    cover: cover || "", coverAlt: fm?.alt_text || decodeEntities(wp.title?.rendered), body: html, published: true, source: wp.link
  }, existing ? wp.slug : null);
}

/* ---------- blog: pages ---------- */
function postCards(posts, fmtDate) {
  return `<ul class="posts">${posts.map((b) => `<li><a class="post-card" href="/blog/${esc(b.slug)}">
    <div class="thumb">${b.cover ? `<img src="/img/${esc(b.cover)}" alt="${esc(b.coverAlt || "")}" loading="lazy" decoding="async">` : ""}</div>
    <div class="txt"><h3>${esc(b.title)}</h3><time datetime="${esc(b.date)}">${esc(fmtDate(b.date))}</time>${b.excerpt ? `<p>${esc(b.excerpt)}</p>` : ""}</div></a></li>`).join("")}</ul>`;
}
const fmtDateGB = (d) => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch { return d; } };

function shell(c, base, o) {
  const accent = safeColour(c.site.accent);
  const v = encodeURIComponent(c.site.iconVersion);
  const nav = navHtml(c, o.path);
  const img = o.ogImage || `${base}/icon-512.jpg?v=${v}`;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="author" content="${esc(c.person.name)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${esc(base + o.path)}">
<link rel="alternate" type="application/rss+xml" title="${esc(c.person.name)} — Blog" href="${esc(base)}/blog/feed.xml">
<meta property="og:type" content="${esc(o.ogType || "website")}">
<meta property="og:site_name" content="${esc(c.person.name)}">
<meta property="og:title" content="${esc(o.ogTitle || o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${esc(base + o.path)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:locale" content="en_GB">
${o.extraHead || ""}
<meta name="twitter:card" content="${o.ogImage ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${esc(o.ogTitle || o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<meta name="twitter:image" content="${esc(img)}">
<meta name="theme-color" content="${accent}">
<meta name="geo.region" content="${esc(c.site.region)}">
<meta name="geo.placename" content="${esc(c.site.placename)}">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=${v}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${v}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, "\\u003c")}</script>
<style>
${CSS(accent)}
.page{padding-top:110px;padding-bottom:80px}
.crumbs{font-size:.9rem;color:var(--muted);margin:0 0 18px}.crumbs a{color:var(--muted)}
.page-h{font-size:clamp(2.2rem,5vw,3.4rem);margin:0 0 10px}
.article{max-width:760px;margin:0 auto}
.article .meta{color:var(--muted);margin:0 0 26px}
.article .cover{margin:0 0 32px;border-radius:var(--r);overflow:hidden}.article .cover img{width:100%;height:auto;display:block}
.prose{font-size:1.1rem;line-height:1.75}
.prose p,.prose li{color:#33393a}.prose h2{font-size:1.6rem;margin:40px 0 12px}.prose h3{font-size:1.3rem;margin:32px 0 10px}
.prose img{max-width:100%;height:auto;border-radius:10px}.prose figure{margin:28px 0}.prose figcaption{font-size:.9rem;color:var(--muted);margin-top:8px;text-align:center}
.prose blockquote{margin:28px 0;padding:6px 0 6px 22px;border-left:4px solid var(--accent);font-style:italic}
.prose a{color:var(--accent)}.prose iframe{display:block;width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:10px}.prose hr{border:0;border-top:1px solid rgba(0,0,0,.12);margin:36px 0}
.prose table{border-collapse:collapse;width:100%}.prose td,.prose th{border:1px solid rgba(0,0,0,.12);padding:8px}
.byline{display:flex;align-items:center;gap:14px;margin:44px 0 0;padding-top:24px;border-top:1px solid rgba(0,0,0,.1)}
.byline img{width:52px;height:52px;border-radius:50%}.byline strong{display:block}
.more-posts{margin-top:70px}
${o.css || ""}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar solid">
  <a class="brand" href="/"><img src="/favicon-32.png?v=${v}" alt="" width="34" height="34">${esc(c.person.name)}</a>
  <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav">&#9776;</button>
  <nav id="nav" aria-label="Main">${nav}</nav>
</header>
<main id="main" class="page">
${o.body}
</main>
<footer>
  <p>&copy; ${new Date().getFullYear()} ${esc(c.footer.text)} · <a href="${esc(safeUrl(privacyHref(c)))}">Privacy Policy</a> · <a href="/blog/feed.xml">RSS</a></p>
</footer>
<script>
(function(){var nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('open'))};})();
</script>
</body>
</html>`;
}

function renderBlogIndex(c, base, posts) {
  const personId = base + "/#person";
  return shell(c, base, {
    title: `Blog | ${c.person.name}`, path: "/blog",
    desc: `News and stories from ${c.person.name}, a volunteer in ${c.site.placename}, ${c.site.county}.`,
    ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Blog", "@id": base + "/blog#blog", name: `${c.person.name} — Blog`, url: base + "/blog", inLanguage: "en-GB", author: { "@id": personId }, isPartOf: { "@id": base + "/#website" },
        blogPost: posts.map((b) => ({ "@type": "BlogPosting", headline: b.title, url: `${base}/blog/${b.slug}`, datePublished: b.date, image: b.cover ? `${base}/img/${b.cover}` : undefined })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base + "/" }, { "@type": "ListItem", position: 2, name: "Blog", item: base + "/blog" }] }
    ] },
    body: `<div class="wrap" style="max-width:1100px;margin:0 auto">
  <p class="crumbs"><a href="/">Home</a> › Blog</p>
  <h1 class="page-h">Blog</h1>
  <p style="color:var(--muted);font-size:1.1rem;margin:0 0 36px">News and stories from my volunteering in ${esc(c.site.placename)} and beyond.</p>
  ${posts.length ? postCards(posts, fmtDateGB) : `<p>No posts yet.</p>`}
</div>`
  });
}

function renderPost(c, base, post, others) {
  const personId = base + "/#person";
  const url = `${base}/blog/${post.slug}`;
  const img = post.cover ? `${base}/img/${post.cover}` : null;
  const v = encodeURIComponent(c.site.iconVersion);
  const words = stripTags(post.body).split(/\s+/).filter(Boolean).length;
  return shell(c, base, {
    title: `${post.title} | ${c.person.name}`, ogTitle: post.title, path: `/blog/${post.slug}`, ogType: "article", ogImage: img,
    desc: post.excerpt || post.title,
    extraHead: `<meta property="article:published_time" content="${esc(post.date)}">
<meta property="article:modified_time" content="${esc(post.updated || post.date)}">
<meta property="article:author" content="${esc(c.person.name)}">`,
    ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", "@id": url + "#post", headline: post.title, description: post.excerpt || undefined, url, mainEntityOfPage: url,
        datePublished: post.date, dateModified: (post.updated || post.date), inLanguage: "en-GB", wordCount: words,
        image: img ? [img] : undefined, author: { "@id": personId, "@type": "Person", name: c.person.name, url: base + "/" },
        publisher: { "@id": personId }, isPartOf: { "@id": base + "/blog#blog" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: base + "/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: url }] }
    ] },
    body: `<article class="article">
  <p class="crumbs"><a href="/">Home</a> › <a href="/blog">Blog</a></p>
  <h1 class="page-h">${esc(post.title)}</h1>
  <p class="meta"><time datetime="${esc(post.date)}">${esc(fmtDateGB(post.date))}</time> · ${Math.max(1, Math.round(words / 200))} min read</p>
  ${post.cover ? `<figure class="cover"><img src="/img/${esc(post.cover)}" alt="${esc(post.coverAlt || "")}" fetchpriority="high"></figure>` : ""}
  <div class="prose">${post.body}</div>
  <div class="byline"><img src="/icon-192.png?v=${v}" alt=""><div><strong>${esc(c.person.name)}</strong><span style="color:var(--muted)">${esc(c.person.jobTitle || "")}${c.site.placename ? ", " + esc(c.site.placename) : ""}</span></div></div>
  <p><a class="button back" href="/blog" style="margin-top:28px">&larr; All posts</a></p>
</article>
${others.length ? `<section class="more-posts" style="max-width:1100px;margin:70px auto 0"><h2>More posts</h2>${postCards(others, fmtDateGB)}</section>` : ""}`
  });
}

function rssFeed(c, base, posts) {
  const x = (s) => esc(s);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${x(c.person.name)} — Blog</title>
  <link>${x(base)}/blog</link>
  <description>${x(c.site.description)}</description>
  <language>en-gb</language>
  <atom:link href="${x(base)}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${posts.slice(0, 30).map((b) => `  <item>
    <title>${x(b.title)}</title>
    <link>${x(base)}/blog/${x(b.slug)}</link>
    <guid isPermaLink="true">${x(base)}/blog/${x(b.slug)}</guid>
    <pubDate>${new Date(b.date + "T12:00:00Z").toUTCString()}</pubDate>
    <description>${x(b.excerpt || "")}</description>
  </item>`).join("\n")}
</channel>
</rss>`;
}

/* ---------- shared section builders ---------- */
const secAward = (c) => c.about.award?.title ? `<aside class="award" aria-label="Award">
      <span class="award-label">${esc(c.about.award.label)}</span>
      <strong>${esc(c.about.award.title)}</strong>
      <span>${esc(c.about.award.subtitle)}</span>
    </aside>` : "";
const secPress = (c, max) => `<ul class="press">${(c.press?.items || []).slice(0, max || 999).map((x) => `<li><a href="${esc(safeUrl(x.url))}"${ext(x.url)}><span class="pub">${esc(x.publisher || "")}${x.date ? " · " + esc(fmtDateGB(x.date)) : ""}</span><strong>${esc(x.title)}</strong></a></li>`).join("")}</ul>`;
const secGroups = (c, max) => `<ul class="cards">${c.groups.items.slice(0, max || 999).map((g) => `<li><a class="card" href="${esc(safeUrl(g.url))}"${ext(g.url)}><h3>${esc(g.name)}</h3>${g.description ? `<p>${esc(g.description)}</p>` : ""}<span class="go">Visit &rarr;</span></a></li>`).join("")}</ul>`;
const secFaq = (c) => c.faq.items.map((f, i) => `<details${i ? "" : " open"}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
const secContact = (c) => `<p>${esc(c.contact.text)}</p>
    <div class="socials">${c.contact.links.map((l) => `<a class="button" rel="me noopener" target="_blank" href="${esc(safeUrl(l.url))}">${esc(l.label)}</a>`).join("")}</div>`;

/* ---------- individual pages ---------- */
function renderSectionPage(c, base, key) {
  const name = c.person.name, place = c.site.placename;
  const alt = altNames(c);
  const crumbs = (label, path) => ({ "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
    { "@type": "ListItem", position: 2, name: label, item: base + path }] });
  const wrap = (label, h1, intro, inner, cls = "") => `<div class="${cls}" style="max-width:1100px;margin:0 auto">
  <p class="crumbs"><a href="/">Home</a> › ${esc(label)}</p>
  <h1 class="page-h">${esc(h1)}</h1>
  ${intro ? `<p class="page-intro">${esc(intro)}</p>` : ""}
  ${inner}
</div>`;
  const pages = {
    about: () => ({
      label: "About", path: "/about", show: true,
      title: `About ${name}${alt.length ? " (" + alt[0] + ")" : ""} | ${place}`,
      desc: c.person.description || c.site.description,
      ld: [{ "@type": "AboutPage", "@id": base + "/about#page", url: base + "/about", name: `About ${name}`, inLanguage: "en-GB", mainEntity: { "@id": base + "/#person" }, isPartOf: { "@id": base + "/#website" } }, crumbs("About", "/about")],
      body: wrap("About", c.about.heading === "About" ? `About ${name}` : c.about.heading, "",
        `<section class="about" style="padding:0">
    <div>${(c.about.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    ${secAward(c)}
  </section>
  ${c.press?.show && c.press.items?.length ? `<h2 style="margin-top:56px">${esc(c.press.heading)}</h2>${secPress(c, 3)}` : ""}
  ${c.groups.show ? `<h2 style="margin-top:56px">${esc(c.groups.heading)}</h2>${secGroups(c)}` : ""}`)
    }),
    volunteering: () => ({
      label: c.groups.heading, path: "/volunteering", show: c.groups.show,
      title: `${c.groups.heading} | ${name}, ${place}`,
      desc: `The groups and charities ${name} volunteers with in ${place} and ${c.site.county}: ${c.groups.items.map((g) => g.name).join(", ")}.`.slice(0, 300),
      ld: [{ "@type": "CollectionPage", url: base + "/volunteering", name: c.groups.heading, inLanguage: "en-GB", about: { "@id": base + "/#person" },
        mainEntity: { "@type": "ItemList", itemListElement: c.groups.items.map((g, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Organization", name: g.name, url: isExternal(g.url) ? g.url : undefined } })) } }, crumbs(c.groups.heading, "/volunteering")],
      body: wrap(c.groups.heading, c.groups.heading, `The groups and charities I volunteer with in ${place} and across ${c.site.county}.`, secGroups(c))
    }),
    press: () => ({
      label: c.press?.heading || "Press", path: "/press", show: !!(c.press?.show && c.press.items?.length),
      title: `${c.press?.heading || "Press"} | ${name}${alt.length ? " (" + alt[0] + ")" : ""}`,
      desc: `News coverage of ${name}${alt.length ? " (" + alt.join(", ") + ")" : ""}, ${c.person.jobTitle ? c.person.jobTitle.toLowerCase() + " " : ""}from ${place}.`,
      ld: [{ "@type": "CollectionPage", url: base + "/press", name: c.press?.heading, inLanguage: "en-GB", about: { "@id": base + "/#person" },
        hasPart: (c.press?.items || []).map((x) => ({ "@type": "NewsArticle", headline: x.title, url: x.url, publisher: x.publisher ? { "@type": "Organization", name: x.publisher } : undefined, datePublished: x.date || undefined })) }, crumbs(c.press?.heading || "Press", "/press")],
      body: wrap(c.press?.heading || "Press", c.press?.heading || "Press", `What the press has written about my work in ${place}.`, secPress(c))
    }),
    faq: () => ({
      label: "FAQ", path: "/faq", show: !!c.faq.show,
      title: `${c.faq.heading} | ${name}`,
      desc: c.faq.items[0] ? `${c.faq.items[0].q} ${c.faq.items[0].a}`.slice(0, 160) : `Questions and answers about ${name}.`,
      ld: [{ "@type": "FAQPage", "@id": base + "/faq#faq", url: base + "/faq", inLanguage: "en-GB",
        mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }, crumbs("FAQ", "/faq")],
      body: wrap("FAQ", c.faq.heading, "", secFaq(c), "faq")
    }),
    contact: () => ({
      label: "Contact", path: "/contact", show: !!c.contact.show,
      title: `Contact ${name} | ${place}`,
      desc: c.contact.text,
      ld: [{ "@type": "ContactPage", url: base + "/contact", name: `Contact ${name}`, inLanguage: "en-GB", about: { "@id": base + "/#person" } }, crumbs("Contact", "/contact")],
      body: wrap("Contact", c.contact.heading, "", `<div class="contact" style="text-align:left;padding:0">${secContact(c)}</div>`)
    })
  };
  const pg = pages[key]?.();
  if (!pg || !pg.show) return null;
  return shell(c, base, { title: pg.title, desc: pg.desc, path: pg.path, ld: { "@context": "https://schema.org", "@graph": pg.ld },
    css: ".contact .socials{justify-content:flex-start}", body: pg.body });
}

/* ---------- router ---------- */
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      if (p.startsWith("/api/")) return await api(req, env, url, ctx);
      const inKey = p.match(/^\/([a-f0-9]{32})\.txt$/);
      if (inKey) { const k = await env.SITE.get("indexnow-key"); if (k && k === inKey[1]) return new Response(k, { headers: { "content-type": "text/plain; charset=utf-8" } }); }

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
      const allPosts = await getIndex(env);
      c.blog = allPosts.filter((b) => b.published);
      const html = (body, status = 200, age = 120) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${age}`, ...SEC } });
      const text = (body, type) => new Response(body, { headers: { "content-type": type, "cache-control": "public, max-age=300", ...SEC } });

      if (p === "/robots.txt") return text(robotsTxt(base), "text/plain; charset=utf-8");
      if (p === "/sitemap.xml") return text(sitemap(c, base), "application/xml; charset=utf-8");
      if (p === "/llms.txt" || p === "/llms-full.txt") return text(llmsTxt(c, base), "text/plain; charset=utf-8");
      if (p === "/manifest.webmanifest") return text(manifest(c), "application/manifest+json");

      const sec = p.match(/^\/(about|volunteering|press|faq|contact)\/?$/);
      if (sec) { const page = renderSectionPage(c, base, sec[1]); if (page) return html(page, 200, 300); }
      if (p === "/blog" || p === "/blog/") return html(renderBlogIndex(c, base, c.blog));
      if (p === "/blog/feed.xml" || p === "/feed" || p === "/feed/") return text(rssFeed(c, base, c.blog), "application/rss+xml; charset=utf-8");
      const bp = p.match(/^\/blog\/([a-z0-9-]{1,90})\/?$/);
      if (bp) {
        const post = c.blog.some((b) => b.slug === bp[1]) ? await env.SITE.get("post:" + bp[1], "json") : null;
        if (post) return html(renderPost(c, base, post, c.blog.filter((b) => b.slug !== post.slug).slice(0, 3)));
      }
      // Old WordPress permalinks (/2026/07/19/slug/) → new blog URLs
      const wpLink = p.match(/^\/\d{4}\/\d{2}\/\d{2}\/([a-z0-9-]{1,90})\/?$/);
      if (wpLink && c.blog.some((b) => b.slug === wpLink[1])) return Response.redirect(`${base}/blog/${wpLink[1]}`, 301);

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
