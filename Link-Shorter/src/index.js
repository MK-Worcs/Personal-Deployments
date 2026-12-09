const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Link Shorter</title>
<style>
:root{color-scheme:dark;--bg:#0b1020;--panel:#121a2d;--line:#26334d;--text:#edf2ff;--muted:#9aa8c2;--accent:#8bd3c7;--danger:#ff8f91}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#172442 0,#0b1020 55%);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;min-height:100vh}
main{width:min(980px,calc(100% - 32px));margin:0 auto;padding:56px 0}.top{display:flex;align-items:center;gap:14px;margin-bottom:30px}.mark{display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:#20364b;color:var(--accent);font-size:23px}.eyebrow{color:var(--accent);text-transform:uppercase;letter-spacing:.14em;font-size:11px;font-weight:700}h1{font-size:28px;margin:2px 0}p{color:var(--muted);margin:6px 0}.card{background:color-mix(in srgb,var(--panel) 94%,transparent);border:1px solid var(--line);border-radius:18px;padding:24px;margin:16px 0;box-shadow:0 18px 60px #0002}
label{display:block;color:var(--muted);font-size:13px;margin-bottom:7px}input{width:100%;background:#0c1324;border:1px solid var(--line);border-radius:10px;padding:12px 13px;color:var(--text);font:inherit;outline:none}input:focus,select:focus{border-color:var(--accent)}select{width:100%;background:#0c1324;border:1px solid var(--line);border-radius:10px;padding:12px 13px;color:var(--text);font:inherit;outline:none}.grid{display:grid;grid-template-columns:1fr 180px;gap:14px}.actions{display:flex;align-items:center;gap:12px;margin-top:16px}button{border:0;border-radius:10px;background:var(--accent);color:#092020;padding:11px 17px;font:700 14px system-ui;cursor:pointer}button:disabled{opacity:.55;cursor:wait}.quiet{background:transparent;color:var(--muted);border:1px solid var(--line)}.status{font-size:13px;color:var(--muted)}.status.error{color:var(--danger)}.toolbar{display:flex;align-items:center;justify-content:space-between}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;margin-top:12px}th{text-align:left;color:var(--muted);font-size:12px;font-weight:600;padding:10px;border-bottom:1px solid var(--line)}td{padding:13px 10px;border-bottom:1px solid #202b41;vertical-align:top}td a{color:var(--accent);text-decoration:none;overflow-wrap:anywhere}.target{max-width:460px;overflow-wrap:anywhere;color:var(--muted);font-size:13px}.empty{text-align:center;padding:28px;color:var(--muted)}.hidden{display:none}.pill{font-size:12px;border:1px solid var(--line);border-radius:99px;padding:4px 9px;color:var(--muted)}
@media(max-width:650px){main{padding-top:30px}.grid{grid-template-columns:1fr}.card{padding:18px}.target{max-width:230px}}
</style>
</head>
<body><main>
<header class="top"><div class="mark">↗</div><div><div class="eyebrow">Your links, your domain</div><h1>Link Shorter</h1></div></header>
<p>Make clean, memorable links and manage them from one place.</p>
<section id="app">
<section class="card">
<div class="eyebrow">Create a short link</div><h2 style="margin:4px 0 18px;font-size:19px">Where should it go?</h2>
<div class="grid"><div><label for="destination">Destination URL</label><input id="destination" type="url" placeholder="https://example.com/a/very/long/link" required></div><div><label for="slug">Custom ending <span style="opacity:.65">(optional)</span></label><input id="slug" maxlength="40" placeholder="summer-sale"></div></div><div style="margin-top:14px"><label for="domain">Short link domain</label><select id="domain"></select></div>
<div class="actions"><button id="create">Shorten link</button><span class="status" id="createStatus"></span></div>
</section>
<section class="card"><div class="toolbar"><div><div class="eyebrow">Your links</div><h2 style="margin:4px 0;font-size:19px">Link library <span class="pill" id="count">0</span></h2></div><button class="quiet" id="admin">Enable delete</button></div>
<div class="table-wrap"><table><thead><tr><th>SHORT LINK</th><th>DESTINATION</th><th>CREATED</th><th></th></tr></thead><tbody id="rows"></tbody></table><div id="empty" class="empty">Your new links will show up here.</div></div></section>
</section>
</main>
<script>
const $=s=>document.querySelector(s);let token=sessionStorage.getItem("ls-token")||"";
const shortUrl=(slug,host=$("#domain")?.value||location.host)=>location.protocol+"//"+host+"/"+encodeURIComponent(slug);
async function loadDomains(){try{const {domains}=await api("/api/domains");const select=$("#domain");select.replaceChildren();for(const host of domains){const option=document.createElement("option");option.value=host;option.textContent=host;select.append(option)}if(domains.includes(location.hostname))select.value=location.hostname}catch(e){setStatus($("#createStatus"),"Could not load domains",true)}}
function setStatus(el,msg,error=false){el.textContent=msg;el.classList.toggle("error",error)}
async function api(path,options={}){const res=await fetch(path,{...options,headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json",...(options.headers||{})}});const data=await res.json().catch(()=>({error:"Unexpected response"}));if(!res.ok)throw Error(data.error||"Request failed");return data}
async function showApp(){ await loadDomains();loadLinks() }
async function loadLinks(){try{const {links}=await api("/api/links");const rows=$("#rows");rows.replaceChildren();$("#count").textContent=links.length;$("#empty").classList.toggle("hidden",links.length>0);for(const l of links){const tr=document.createElement("tr"),shortCell=document.createElement("td"),dest=document.createElement("td"),created=document.createElement("td"),actions=document.createElement("td"),a=document.createElement("a"),d=document.createElement("div"),del=document.createElement("button");a.href=shortUrl(l.slug);a.textContent=a.href;a.target="_blank";a.rel="noopener";shortCell.append(a);d.className="target";d.textContent=l.url;dest.append(d);created.textContent=new Date(l.created_at).toLocaleDateString();del.className="quiet";del.textContent="Delete";del.onclick=()=>removeLink(l.slug);actions.append(del);tr.append(shortCell,dest,created,actions);rows.append(tr)}}catch(e){if(e.message==="Unauthorized")signOut()}}
async function createLink(){const button=$("#create");button.disabled=true;setStatus($("#createStatus"),"");try{const data=await api("/api/links",{method:"POST",body:JSON.stringify({url:$("#destination").value.trim(),slug:$("#slug").value.trim(),hostname:$("#domain").value})});setStatus($("#createStatus"),"Created "+shortUrl(data.slug,data.hostname));$("#destination").value="";$("#slug").value="";loadLinks()}catch(e){setStatus($("#createStatus"),e.message,true)}finally{button.disabled=false}}
async function removeLink(slug){if(!confirm("Delete /"+slug+"?"))return;try{await api("/api/links/"+encodeURIComponent(slug),{method:"DELETE"});loadLinks()}catch(e){alert(e.message)}}
function enableAdmin(){const value=prompt("Enter the admin token to enable link deletion");if(value){token=value.trim();sessionStorage.setItem("ls-token",token);loadLinks()}}
$("#create").onclick=createLink;$("#admin").onclick=enableAdmin;$("#domain").onchange=loadLinks;
showApp()
</script></body></html>`;

const CUSTOM_DOMAINS = ["links.matthewkenny.co.uk","links.dcwwg.org.uk","links.saltwaydigital.co.uk"];
const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
const slugOk = s => /^[a-zA-Z0-9_-]{1,40}$/.test(s);
async function authorized(request, env) {
  const value = request.headers.get("authorization") || "";
  const supplied = value.startsWith("Bearer ") ? value.slice(7) : "";
  if (!env.ADMIN_TOKEN || !supplied) return false;
  const enc = new TextEncoder();
  const [a,b] = await Promise.all([crypto.subtle.digest("SHA-256",enc.encode(supplied)),crypto.subtle.digest("SHA-256",enc.encode(env.ADMIN_TOKEN))]);
  return crypto.subtle.timingSafeEqual ? crypto.subtle.timingSafeEqual(a,b) : [...new Uint8Array(a)].every((v,i)=>v===new Uint8Array(b)[i]);
}
function randomSlug() {
  const chars="abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";const bytes=new Uint8Array(7);crypto.getRandomValues(bytes);
  return [...bytes].map(n=>chars[n%chars.length]).join("");
}
export default {async fetch(request,env) {
  const url=new URL(request.url), path=url.pathname;
  if (request.method==="GET" && path==="/") return new Response(PAGE,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"}});
  if (path.startsWith("/api/")) {
    if(path==="/api/domains" && request.method==="GET") return json({domains:CUSTOM_DOMAINS});
    if(path==="/api/links" && request.method==="GET") {
      const {results=[]}=await env.DB.prepare("SELECT slug, url, created_at, clicks FROM links ORDER BY created_at DESC").all();
      return json({links:results});
    }
    if(path==="/api/links" && request.method==="POST") {
      let input;try{input=await request.json()}catch{return json({error:"Invalid JSON"},400)}
      const hostname=String(input.hostname||url.hostname).toLowerCase();if(!CUSTOM_DOMAINS.includes(hostname)&&hostname!==url.hostname)return json({error:"Choose one of the configured domains"},400);
      const destination=String(input.url||"").trim();let target;try{target=new URL(destination)}catch{return json({error:"Enter a valid destination URL"},400)}
      if(!["http:","https:"].includes(target.protocol))return json({error:"Only http and https URLs are allowed"},400);
      if(target.href.length>2048)return json({error:"Destination URLs must be 2,048 characters or fewer"},400);
      let slug=String(input.slug||"").trim();
      if(slug && !slugOk(slug))return json({error:"Use 1–40 letters, numbers, hyphens or underscores"},400);
      if(!slug){for(let i=0;i<5;i++){const candidate=randomSlug();const exists=await env.DB.prepare("SELECT 1 FROM links WHERE slug=?").bind(candidate).first();if(!exists){slug=candidate;break}}}
      if(!slug)return json({error:"Could not create a unique link; try again"},503);
      try{await env.DB.prepare("INSERT INTO links (slug,url,created_at,clicks) VALUES (?,?,?,0)").bind(slug,target.href,new Date().toISOString()).run()}catch{return json({error:"That short ending is already in use"},409)}
      return json({slug,hostname},201);
    }
    if(path.startsWith("/api/links/") && request.method==="DELETE") {
      if(!await authorized(request,env)) return json({error:"Unauthorized"},401);
      const slug=decodeURIComponent(path.slice("/api/links/".length));if(!slugOk(slug))return json({error:"Invalid short ending"},400);
      await env.DB.prepare("DELETE FROM links WHERE slug=?").bind(slug).run();return json({ok:true});
    }
    return json({error:"Not found"},404);
  }
  if(request.method==="GET" && path.length>1) {
    let slug;try{slug=decodeURIComponent(path.slice(1))}catch{return new Response("Not found",{status:404})}
    if(!slugOk(slug))return new Response("Not found",{status:404});
    const row=await env.DB.prepare("SELECT url FROM links WHERE slug=?").bind(slug).first();
    if(!row)return new Response("Short link not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
    await env.DB.prepare("UPDATE links SET clicks=clicks+1 WHERE slug=?").bind(slug).run();
    return Response.redirect(row.url,302);
  }
  return new Response("Method not allowed",{status:405});
}};
