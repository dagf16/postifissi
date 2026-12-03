// PostiFissi — generatore di sito statico senza dipendenze.
// Uso: node src/build.mjs  (output in dist/)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { guide } from "./content/guide.mjs";
import { pagine, CONTATTO, TITOLARE } from "./content/pagine.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "dist");
// BASE_PATH: "/postifissi" per GitHub Pages; stringa vuota ("") per un dominio dedicato sulla radice.
function normalizeBase(raw) {
  if (raw === undefined || raw === null) return "/postifissi";
  const trimmed = String(raw).trim();
  if (trimmed === "" || trimmed === "/") return "";
  return "/" + trimmed.replace(/^\/+|\/+$/g, "");
}
const BASE_PATH = normalizeBase(process.env.BASE_PATH);
const SITE = (process.env.SITE_URL || (BASE_PATH ? `https://dagf16.github.io${BASE_PATH}` : "https://dagf16.github.io/postifissi")).replace(/\/$/, "");
const NOW = process.env.BUILD_NOW ? new Date(process.env.BUILD_NOW) : new Date();

/** Percorso interno (es. /concorsi/) → percorso pubblicato (es. /postifissi/concorsi/). */
function href(path) {
  if (path == null || path === "" || path === "/") return BASE_PATH ? `${BASE_PATH}/` : "/";
  return BASE_PATH + path;
}
/** Riscrive href/src/action che partono dalla radice, senza toccare i link esterni. */
function withBase(html) {
  if (!BASE_PATH) return html;
  return html.replace(/\b(href|src|action)="(\/[^"]*)"/g, (full, attr, path) => {
    if (path.startsWith("//")) return full;
    if (path === BASE_PATH || path.startsWith(BASE_PATH + "/") || path.startsWith(BASE_PATH + "?")) return full;
    return `${attr}="${href(path)}"`;
  });
}
const SITE_NAME = "PostiFissi";
const IN_SCADENZA_GIORNI = 15;
const DAY = 864e5;

const concorsi = JSON.parse(fs.readFileSync(path.join(SRC, "data/concorsi.json"), "utf8"));

// ---------- utilità ----------
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fmtData = (iso) => new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Rome" }).format(new Date(iso));
const giorni = (iso) => Math.ceil((new Date(iso) - NOW) / DAY);
const isScaduto = (c) => new Date(c.scadenza) <= NOW;
const postiTxt = (c) => (c.posti ? `${c.posti.toLocaleString("it-IT")} ${c.posti === 1 ? "posto" : "posti"}` : "Posti non specificati");
const write = (rel, content) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const out = rel.endsWith(".html") && typeof content === "string" ? withBase(content) : content;
  fs.writeFileSync(file, out);
};
const urls = []; // per la sitemap

const TITOLI = [
  { nome: "Licenza media", slug: "licenza-media", desc: "Concorsi pubblici aperti a chi ha la licenza media (scuola secondaria di primo grado)." },
  { nome: "Diploma", slug: "diploma", desc: "Concorsi pubblici per diplomati: impiegati, istruttori, agenti di polizia locale, tecnici e forze armate." },
  { nome: "Laurea", slug: "laurea", desc: "Concorsi pubblici per laureati: funzionari, ispettori, medici, infermieri, tecnici e profili specialistici." },
];
const SETTORI = ["Enti locali", "Sanità", "Forze dell'ordine", "Scuola e Università", "Amministrativo", "Tecnico e IT", "Giustizia"];

const aperti = concorsi.filter((c) => !isScaduto(c)).sort((a, b) => new Date(a.scadenza) - new Date(b.scadenza));
const scaduti = concorsi.filter(isScaduto).sort((a, b) => new Date(b.scadenza) - new Date(a.scadenza));
const regioniPresenti = [...new Set(concorsi.flatMap((c) => c.regioni))].sort((a, b) => (a === "Nazionale" ? -1 : b === "Nazionale" ? 1 : a.localeCompare(b, "it")));
const countAperti = (fn) => aperti.filter(fn).length;

// ---------- layout ----------
const ICON_SUN = `<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
const ICON_MOON = `<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
const LOGO = fs.readFileSync(path.join(SRC, "assets/logo.svg"), "utf8").replace(' role="img" aria-label="PostiFissi"', ' aria-hidden="true"');

function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE + it.url })),
  };
}
function crumbsHtml(items) {
  return `<nav aria-label="Percorso"><ol class="crumbs">${items
    .map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(it.name)}</li>` : `<li><a href="${it.url}">${esc(it.name)}</a></li>`))
    .join("")}</ol></nav>`;
}

function layout({ url, title, description, body, crumbs, jsonld = [], ogImage = "/og/default.png", ogType = "website", noindex = false, nav = "" }) {
  const fullTitle = url === "/" ? title : `${title} | ${SITE_NAME}`;
  const canonical = SITE + url;
  const ld = [...jsonld];
  if (crumbs) ld.push(breadcrumbLd(crumbs));
  if (!noindex) urls.push(url);
  const navLink = (href, label, cls = "") => `<a href="${href}"${cls ? ` class="${cls}"` : ""}${nav === href ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#0f4c5c" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e151b" media="(prefers-color-scheme: dark)">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:locale" content="it_IT">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}${ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/style.css">
<script>try{var t=localStorage.getItem('pf-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body>
<a class="skip" href="#contenuto">Vai al contenuto</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/" aria-label="PostiFissi, home">${LOGO}<span>Posti<b>Fissi</b></span></a>
<nav class="nav" aria-label="Menu principale">
${navLink("/in-scadenza/", "In scadenza")}
${navLink("/regioni/", "Regioni", "hide-sm")}
${navLink("/guide/", "Guide")}
${navLink("/chi-siamo/", "Chi siamo", "hide-sm")}
<button class="theme-btn" type="button" data-theme-toggle aria-label="Cambia tema chiaro/scuro" title="Tema chiaro/scuro">${ICON_SUN}${ICON_MOON}</button>
</nav>
</div></header>
<main id="contenuto">
${body}
</main>
<footer class="site-footer"><div class="wrap">
<div class="cols">
<div><h4>PostiFissi</h4><p>Il motore di ricerca dei concorsi pubblici, spiegati semplici. Schede verificate sulle fonti ufficiali, con link diretto al bando.</p></div>
<div><h4>Cerca</h4><ul><li><a href="/concorsi/">Tutti i concorsi aperti</a></li><li><a href="/in-scadenza/">In scadenza</a></li><li><a href="/regioni/">Per regione</a></li><li><a href="/titoli/">Per titolo di studio</a></li><li><a href="/settori/">Per settore</a></li><li><a href="/archivio/">Archivio</a></li></ul></div>
<div><h4>Impara</h4><ul>${guide.map((g) => `<li><a href="/guide/${g.slug}/">${esc(g.titolo.split(":")[0])}</a></li>`).join("")}</ul></div>
<div><h4>Info</h4><ul><li><a href="/chi-siamo/">Chi siamo</a></li><li><a href="/contatti/">Contatti</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/cookie/">Cookie</a></li></ul></div>
</div>
<p class="small">PostiFissi è un sito indipendente, non collegato alle amministrazioni pubbliche. Le informazioni sono riassunti: fa fede sempre il bando ufficiale. Nessuna pubblicità attiva.</p>
</div></footer>
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

// ---------- componenti ----------
function badgeStatico(c) {
  if (isScaduto(c)) return `<span class="badge off" data-badge>Scaduto</span>`;
  const d = giorni(c.scadenza);
  const cls = d <= 7 ? "danger" : d <= 30 ? "warn" : "ok";
  const txt = d <= 1 ? "Scade oggi o domani" : d <= 30 ? `Scade tra ${d} giorni` : `Aperto · ${d} giorni`;
  return `<span class="badge ${cls}" data-badge>${txt}</span>`;
}
function card(c, h = "h3") {
  const text = [c.titolo, c.ente, c.profilo, c.sede, c.regioni.join(" "), c.settore, c.titoloStudio].join(" ");
  return `<li class="card" data-card data-scadenza="${c.scadenza}" data-regioni="${esc(c.regioni.join("|"))}" data-titolo="${esc(c.titoloStudio)}" data-settore="${esc(c.settore)}" data-posti="${c.posti || 0}" data-text="${esc(text)}">
<${h}><a href="/concorsi/${c.slug}/">${esc(c.titolo)}</a></${h}>
<p class="ente">${esc(c.ente)}</p>
<ul class="meta"><li class="chip">📍 ${esc(c.regioni.length > 2 ? `${c.regioni.length} regioni` : c.regioni.join(", "))}</li><li class="chip">🎓 ${esc(c.titoloStudio)}</li><li class="chip">${esc(c.settore)}</li></ul>
<div class="foot"><span><span class="posti">${esc(postiTxt(c))}</span> · scade il ${esc(fmtData(c.scadenza))}</span>${badgeStatico(c)}</div>
</li>`;
}
function lista(arr, mode = "open", emptyMsg = "Nessun concorso aperto in questa sezione al momento.") {
  if (!arr.length) return `<p class="empty">${esc(emptyMsg)}</p>`;
  return `<ul class="cards" data-list="${mode}">${arr.map((c) => card(c)).join("")}</ul>`;
}
function pageHead(crumbs, h1, lead) {
  return `<div class="page-head"><div class="wrap">${crumbsHtml(crumbs)}<h1>${esc(h1)}</h1>${lead ? `<p>${lead}</p>` : ""}</div></div>`;
}
function itemListLd(name, arr) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: arr.length,
    itemListElement: arr.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/concorsi/${c.slug}/`, name: c.titolo })),
  };
}
const optionList = (arr, label) => `<option value="">${label}</option>` + arr.map((v) => `<option value="${esc(v.value ?? v)}">${esc(v.label ?? v)}</option>`).join("");

function searchForm() {
  const reg = regioniPresenti.map((r) => ({ value: r, label: r === "Nazionale" ? "Nazionali (tutta Italia)" : r }));
  return `<form class="search" data-search role="search" action="/concorsi/" method="get">
<div class="q"><label for="q">Cerca un concorso</label><input id="q" name="q" type="search" placeholder="Es. infermiere, istruttore, polizia, Genova…" autocomplete="off"></div>
<div class="filters">
<div><label for="f-regione">Regione</label><select id="f-regione" name="regione">${optionList(reg, "Tutte")}</select></div>
<div><label for="f-titolo">Titolo di studio</label><select id="f-titolo" name="titolo">${optionList(TITOLI.map((t) => t.nome), "Tutti")}</select></div>
<div><label for="f-settore">Settore</label><select id="f-settore" name="settore">${optionList(SETTORI, "Tutti")}</select></div>
<div><label for="f-scadenza">Scadenza</label><select id="f-scadenza" name="scadenza"><option value="">Tutti aperti</option><option value="7">Entro 7 giorni</option><option value="30">Entro 30 giorni</option></select></div>
<div><label for="f-ordina">Ordina per</label><select id="f-ordina" name="ordina"><option value="scadenza">Scadenza più vicina</option><option value="posti">Più posti</option></select></div>
</div>
</form>
<div class="results-bar"><p aria-live="polite"><strong data-count>${aperti.length} concorsi aperti</strong> · aggiornato al ${fmtData(NOW.toISOString())}</p><button class="btn ghost small" type="button" data-reset>Azzera filtri</button></div>
${lista(aperti)}
<p class="empty hidden" data-empty>Nessun concorso corrisponde ai filtri. Prova ad allargare la ricerca o <button class="btn ghost small" type="button" data-reset>azzera i filtri</button>.</p>`;
}
// collega anche il secondo pulsante "azzera" (gestito da app.js tramite data-reset sul primo)

function quickNav() {
  const regLinks = regioniPresenti.map((r) => `<li><a href="/regioni/${slugify(r)}/">${esc(r)}<span class="n">${countAperti((c) => c.regioni.includes(r))}</span></a></li>`).join("");
  const titLinks = TITOLI.map((t) => `<li><a href="/titoli/${t.slug}/">${esc(t.nome)}<span class="n">${countAperti((c) => c.titoloStudio === t.nome)}</span></a></li>`).join("");
  const setLinks = SETTORI.filter((s) => concorsi.some((c) => c.settore === s)).map((s) => `<li><a href="/settori/${slugify(s)}/">${esc(s)}<span class="n">${countAperti((c) => c.settore === s)}</span></a></li>`).join("");
  return `<section aria-labelledby="esplora"><h2 id="esplora">Esplora i concorsi</h2><div class="quick">
<div class="panel"><h3>Per regione</h3><ul class="links">${regLinks}</ul></div>
<div class="panel"><h3>Per titolo di studio</h3><ul class="links">${titLinks}<li><a href="/in-scadenza/">⏳ In scadenza<span class="n">${aperti.filter((c) => giorni(c.scadenza) <= IN_SCADENZA_GIORNI).length}</span></a></li></ul></div>
<div class="panel"><h3>Per settore</h3><ul class="links">${setLinks}</ul></div>
</div></section>`;
}

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE + "/",
  inLanguage: "it-IT",
  description: "Motore di ricerca dei concorsi pubblici in Italia con schede semplici e link diretto ai bandi ufficiali.",
  potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE}/concorsi/?q={search_term_string}` }, "query-input": "required name=search_term_string" },
};
const orgLd = { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE + "/", logo: SITE + "/apple-touch-icon.png" };

// ---------- pulizia output e asset ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of ["style.css", "app.js"]) write(`assets/${f}`, fs.readFileSync(path.join(SRC, "assets", f)));
write("favicon.svg", fs.readFileSync(path.join(SRC, "assets/favicon.svg")));
const ogDir = path.join(SRC, "assets/og");
if (fs.existsSync(ogDir)) for (const f of fs.readdirSync(ogDir)) write(`og/${f}`, fs.readFileSync(path.join(ogDir, f)));
const touch = path.join(SRC, "assets/apple-touch-icon.png");
if (fs.existsSync(touch)) write("apple-touch-icon.png", fs.readFileSync(touch));
const ogFor = (slug) => (fs.existsSync(path.join(ogDir, `${slug}.png`)) ? `/og/${slug}.png` : "/og/default.png");

// ---------- HOME ----------
write("index.html", layout({
  url: "/",
  title: "PostiFissi – Concorsi pubblici aperti, spiegati semplici",
  description: `Cerca tra ${aperti.length} concorsi pubblici aperti in Italia per regione, titolo di studio, settore e scadenza. Schede chiare e link diretto al bando ufficiale.`,
  jsonld: [websiteLd, orgLd, itemListLd("Concorsi pubblici aperti", aperti)],
  body: `<div class="hero"><div class="wrap">
<h1>Concorsi pubblici aperti, spiegati semplici</h1>
<p class="lead">Trova il concorso giusto per te in pochi secondi. Ogni scheda è verificata sulla fonte ufficiale e porta dritta al bando.</p>
${searchForm()}
</div></div>
<div class="wrap">${quickNav()}
<section aria-labelledby="guide-h"><h2 id="guide-h">Prima di fare domanda</h2><div class="quick">${guide.slice(0, 3).map((g) => `<div class="panel"><h3><a href="/guide/${g.slug}/">${esc(g.titolo)}</a></h3><p>${esc(g.descrizione)}</p></div>`).join("")}</div></section>
<aside class="ad-slot" aria-hidden="true"></aside>
</div>`,
}));

// ---------- /concorsi/ (lista completa + ricerca senza JS) ----------
write("concorsi/index.html", layout({
  url: "/concorsi/",
  title: "Tutti i concorsi pubblici aperti",
  description: `Elenco completo dei ${aperti.length} concorsi pubblici aperti verificati da PostiFissi, con filtri per regione, titolo di studio, settore e scadenza.`,
  crumbs: [{ name: "Home", url: "/" }, { name: "Concorsi aperti", url: "/concorsi/" }],
  jsonld: [itemListLd("Concorsi pubblici aperti", aperti)],
  body: pageHead([{ name: "Home", url: "/" }, { name: "Concorsi aperti", url: "/concorsi/" }], "Tutti i concorsi pubblici aperti", "Usa i filtri per restringere la ricerca. I bandi scaduti finiscono automaticamente in archivio.") + `<div class="wrap" style="margin-top:1rem">${searchForm()}</div>`,
}));

// ---------- DETTAGLIO ----------
for (const c of concorsi) {
  const url = `/concorsi/${c.slug}/`;
  const scaduto = isScaduto(c);
  const crumbs = [{ name: "Home", url: "/" }, { name: scaduto ? "Archivio" : "Concorsi aperti", url: scaduto ? "/archivio/" : "/concorsi/" }, { name: c.titolo, url }];
  const desc = `${c.ente}: ${postiTxt(c).toLowerCase()}, ${c.titoloStudio.toLowerCase()}, ${c.regioni.length > 2 ? "più regioni" : c.regioni.join(", ")}. Scadenza ${c.scadenzaTesto}. Requisiti, prove e link al bando ufficiale.`;
  const isNaz = c.regioni.includes("Nazionale");
  const jobLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: c.profilo,
    description: `<p>${esc(c.riassunto)}</p><p><strong>Requisiti:</strong></p><ul>${c.requisiti.map((r) => `<li>${esc(r)}</li>`).join("")}</ul><p><strong>Prove:</strong></p><ul>${c.prove.map((r) => `<li>${esc(r)}</li>`).join("")}</ul><p>Bando ufficiale: ${esc(c.linkBando)}</p>`,
    datePosted: c.pubblicato,
    validThrough: c.scadenza,
    employmentType: /indeterminato/i.test(c.contratto) ? "FULL_TIME" : "OTHER",
    hiringOrganization: { "@type": "Organization", name: c.ente, sameAs: c.linkEnte || c.linkBando },
    ...(isNaz
      ? { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IT" } } }
      : { jobLocation: c.regioni.map((r) => ({ "@type": "Place", address: { "@type": "PostalAddress", addressRegion: r, addressCountry: "IT" } })) }),
    ...(c.posti ? { totalJobOpenings: c.posti } : {}),
    educationRequirements: { "@type": "EducationalOccupationalCredential", credentialCategory: c.titoloStudio === "Laurea" ? "bachelor degree" : c.titoloStudio === "Diploma" ? "high school" : "high school" },
    industry: "Pubblica amministrazione",
    url: SITE + url,
  };
  const linkRow = (href, label) => `<a class="btn" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const body = `${pageHead(crumbs, c.titolo, esc(c.riassunto))}
<div class="narrow prose" data-detail-scadenza="${c.scadenza}">
<p class="expired-banner" role="status">⚠️ Questo concorso è scaduto: non è più possibile presentare domanda. Lo trovi nell'<a href="/archivio/" style="color:#fff">archivio</a>.</p>
<p>${badgeStatico(c)}</p>
<dl class="facts">
<div><dt>Ente</dt><dd>${esc(c.ente)}</dd></div>
<div><dt>Posti</dt><dd>${c.posti ? esc(postiTxt(c)) : esc(c.postiNota || "Non specificato")}</dd></div>
<div><dt>Regione / sede</dt><dd>${esc(c.regioni.join(", "))} – ${esc(c.sede)}</dd></div>
<div><dt>Titolo di studio minimo</dt><dd>${esc(c.titoloStudio)}</dd></div>
<div><dt>Settore</dt><dd>${esc(c.settore)}</dd></div>
<div><dt>Contratto</dt><dd>${esc(c.contratto)}</dd></div>
<div><dt>Scadenza domande</dt><dd>${esc(c.scadenzaTesto)}</dd></div>
<div><dt>Ultima verifica</dt><dd>${esc(fmtData(c.lastVerified + "T12:00:00+01:00"))} · fonte: ${esc(c.fonte)}</dd></div>
</dl>
<h2>Requisiti principali</h2>
<ul>${c.requisiti.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
<h2>Prove previste</h2>
<ul>${c.prove.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
<h2>Come candidarsi</h2>
<ul>${c.comeCandidarsi.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
<div class="cta">
<strong>Leggi il bando ufficiale prima di fare domanda</strong>
${linkRow(c.linkBando, "Apri il bando ufficiale")}
${c.linkInpa && c.linkInpa !== c.linkBando ? `<a href="${esc(c.linkInpa)}" target="_blank" rel="noopener noreferrer">Scheda del concorso su inPA ↗</a>` : ""}
${c.linkEnte ? `<a href="${esc(c.linkEnte)}" target="_blank" rel="noopener noreferrer">Sito dell'ente ↗</a>` : ""}
<p>Il riassunto di PostiFissi ti aiuta a capire in fretta, ma fa fede solo il bando ufficiale. Controlla sempre eventuali rettifiche o proroghe.</p>
</div>
<p>Ti serve aiuto? Leggi <a href="/guide/come-leggere-un-bando/">come leggere un bando</a> e <a href="/guide/spid-cie-pec-cosa-serve/">cosa serve prima di fare domanda</a>.</p>
<p class="disclaimer">Hai notato un errore? <a href="/contatti/">Segnalacelo</a>: verifichiamo sulla fonte e correggiamo.</p>
</div>`;
  write(`concorsi/${c.slug}/index.html`, layout({
    url, title: `${c.titolo}${scaduto ? " (scaduto)" : ""}`, description: desc, crumbs, ogImage: ogFor(c.slug), ogType: "article",
    jsonld: scaduto ? [] : [jobLd], body,
  }));
}

// ---------- REGIONI ----------
const regCrumb = [{ name: "Home", url: "/" }, { name: "Regioni", url: "/regioni/" }];
write("regioni/index.html", layout({
  url: "/regioni/", title: "Concorsi pubblici per regione", nav: "/regioni/",
  description: "Concorsi pubblici aperti divisi per regione, più i concorsi nazionali validi in tutta Italia.",
  crumbs: regCrumb,
  body: pageHead(regCrumb, "Concorsi pubblici per regione", "Scegli la tua regione. I concorsi nazionali sono aperti a candidati di tutta Italia.") +
    `<div class="wrap"><section><ul class="links">${regioniPresenti.map((r) => `<li><a href="/regioni/${slugify(r)}/">${esc(r)}<span class="n">${countAperti((c) => c.regioni.includes(r))}</span></a></li>`).join("")}</ul></section></div>`,
}));
for (const r of regioniPresenti) {
  const url = `/regioni/${slugify(r)}/`;
  const crumbs = [...regCrumb, { name: r, url }];
  const qui = aperti.filter((c) => c.regioni.includes(r));
  const naz = r === "Nazionale" ? [] : aperti.filter((c) => c.regioni.includes("Nazionale"));
  const isNaz = r === "Nazionale";
  write(`regioni/${slugify(r)}/index.html`, layout({
    url, crumbs,
    title: isNaz ? "Concorsi pubblici nazionali aperti" : `Concorsi pubblici in ${r}: bandi aperti`,
    description: isNaz ? `${qui.length} concorsi pubblici nazionali aperti a candidati di tutta Italia: forze dell'ordine, ministeri e grandi enti. Schede semplici e link al bando.` : `${qui.length} concorsi pubblici aperti in ${r}, più i concorsi nazionali. Requisiti, scadenze e link diretto ai bandi ufficiali.`,
    jsonld: [itemListLd(isNaz ? "Concorsi nazionali" : `Concorsi in ${r}`, qui)],
    body: pageHead(crumbs, isNaz ? "Concorsi pubblici nazionali" : `Concorsi pubblici in ${r}`, isNaz ? "Concorsi aperti a candidati di tutta Italia, con sedi di lavoro in più regioni." : `Bandi aperti con sede di lavoro in ${esc(r)}. Più sotto trovi anche i concorsi nazionali.`) +
      `<div class="wrap"><section>${lista(qui, "open", `Al momento non abbiamo concorsi aperti verificati in ${r}.`)}</section>${naz.length ? `<section><h2>Concorsi nazionali aperti anche a te</h2>${lista(naz)}</section>` : ""}</div>`,
  }));
}

// ---------- TITOLI ----------
const titCrumb = [{ name: "Home", url: "/" }, { name: "Titolo di studio", url: "/titoli/" }];
write("titoli/index.html", layout({
  url: "/titoli/", title: "Concorsi pubblici per titolo di studio", crumbs: titCrumb,
  description: "Concorsi pubblici aperti per chi ha la licenza media, il diploma o la laurea.",
  body: pageHead(titCrumb, "Concorsi per titolo di studio", "Il titolo indicato è quello minimo richiesto: con un titolo superiore puoi spesso partecipare anche ai concorsi per titoli inferiori, ma controlla sempre il bando.") +
    `<div class="wrap"><section><ul class="links">${TITOLI.map((t) => `<li><a href="/titoli/${t.slug}/">${esc(t.nome)}<span class="n">${countAperti((c) => c.titoloStudio === t.nome)}</span></a></li>`).join("")}</ul></section></div>`,
}));
for (const t of TITOLI) {
  const url = `/titoli/${t.slug}/`;
  const crumbs = [...titCrumb, { name: t.nome, url }];
  const arr = aperti.filter((c) => c.titoloStudio === t.nome);
  const h = t.nome === "Laurea" ? "Concorsi pubblici per laureati" : t.nome === "Diploma" ? "Concorsi pubblici per diplomati" : "Concorsi pubblici con licenza media";
  write(`titoli/${t.slug}/index.html`, layout({
    url, crumbs, title: `${h}: bandi aperti`, description: `${arr.length} ${t.desc.charAt(0).toLowerCase() + t.desc.slice(1)} Scadenze e link ai bandi ufficiali.`,
    jsonld: [itemListLd(h, arr)],
    body: pageHead(crumbs, h, esc(t.desc)) + `<div class="wrap"><section>${lista(arr)}</section></div>`,
  }));
}

// ---------- SETTORI ----------
const setCrumb = [{ name: "Home", url: "/" }, { name: "Settori", url: "/settori/" }];
const settoriPresenti = SETTORI.filter((s) => concorsi.some((c) => c.settore === s));
write("settori/index.html", layout({
  url: "/settori/", title: "Concorsi pubblici per settore", crumbs: setCrumb,
  description: "Concorsi pubblici aperti per settore: enti locali, sanità, forze dell'ordine, amministrativo, tecnico e IT.",
  body: pageHead(setCrumb, "Concorsi per settore", "") + `<div class="wrap"><section><ul class="links">${settoriPresenti.map((s) => `<li><a href="/settori/${slugify(s)}/">${esc(s)}<span class="n">${countAperti((c) => c.settore === s)}</span></a></li>`).join("")}</ul></section></div>`,
}));
for (const s of settoriPresenti) {
  const url = `/settori/${slugify(s)}/`;
  const crumbs = [...setCrumb, { name: s, url }];
  const arr = aperti.filter((c) => c.settore === s);
  write(`settori/${slugify(s)}/index.html`, layout({
    url, crumbs, title: `Concorsi ${s}: bandi aperti`, description: `${arr.length} concorsi pubblici aperti nel settore ${s}. Requisiti, scadenze e link diretto ai bandi ufficiali.`,
    jsonld: [itemListLd(`Concorsi ${s}`, arr)],
    body: pageHead(crumbs, `Concorsi pubblici: ${s}`, "") + `<div class="wrap"><section>${lista(arr)}</section></div>`,
  }));
}

// ---------- IN SCADENZA ----------
{
  const arr = aperti.filter((c) => giorni(c.scadenza) <= IN_SCADENZA_GIORNI);
  const crumbs = [{ name: "Home", url: "/" }, { name: "In scadenza", url: "/in-scadenza/" }];
  write("in-scadenza/index.html", layout({
    url: "/in-scadenza/", crumbs, nav: "/in-scadenza/", title: "Concorsi pubblici in scadenza",
    description: `I concorsi pubblici che chiudono entro ${IN_SCADENZA_GIORNI} giorni: ${arr.length} bandi da non perdere, con data e ora esatta di scadenza.`,
    jsonld: [itemListLd("Concorsi in scadenza", arr)],
    body: pageHead(crumbs, "Concorsi in scadenza", `Bandi che chiudono entro ${IN_SCADENZA_GIORNI} giorni, dal più urgente. Attenzione all'ora: molte scadenze sono a mezzogiorno.`) + `<div class="wrap"><section>${lista(arr, "open", "Nessun concorso in scadenza nei prossimi giorni.")}</section></div>`,
  }));
}

// ---------- ARCHIVIO ----------
{
  const crumbs = [{ name: "Home", url: "/" }, { name: "Archivio", url: "/archivio/" }];
  write("archivio/index.html", layout({
    url: "/archivio/", crumbs, title: "Archivio concorsi scaduti",
    description: "Concorsi pubblici con domande chiuse. Utili per capire come sono fatti i bandi e prepararsi alle prossime edizioni.",
    body: pageHead(crumbs, "Archivio dei concorsi scaduti", "Qui finiscono automaticamente i bandi con domande chiuse. Non è più possibile candidarsi: restano per consultazione.") +
      `<div class="wrap"><section>${scaduti.length ? `<ul class="cards" data-list="archive">${scaduti.map((c) => card(c)).join("")}</ul>` : `<p class="empty">L'archivio è vuoto: tutti i concorsi pubblicati sono ancora aperti.</p>`}</section></div>`,
  }));
}

// ---------- GUIDE ----------
const guideCrumb = [{ name: "Home", url: "/" }, { name: "Guide", url: "/guide/" }];
write("guide/index.html", layout({
  url: "/guide/", crumbs: guideCrumb, nav: "/guide/", title: "Guide pratiche ai concorsi pubblici",
  description: "Guide semplici per partecipare ai concorsi pubblici: portale inPA, SPID, CIE e PEC, come leggere un bando e come preparare le prove.",
  body: pageHead(guideCrumb, "Guide pratiche ai concorsi pubblici", "Tutto quello che serve sapere prima di fare domanda, spiegato senza giri di parole.") +
    `<div class="wrap"><section><div class="quick">${guide.map((g) => `<div class="panel"><h3><a href="/guide/${g.slug}/">${esc(g.titolo)}</a></h3><p>${esc(g.descrizione)}</p><p class="ente">Lettura: ${esc(g.tempo)}</p></div>`).join("")}</div></section></div>`,
}));
for (const g of guide) {
  const url = `/guide/${g.slug}/`;
  const crumbs = [...guideCrumb, { name: g.titolo, url }];
  write(`guide/${g.slug}/index.html`, layout({
    url, crumbs, title: g.titolo, description: g.descrizione, ogType: "article",
    jsonld: [{ "@context": "https://schema.org", "@type": "Article", headline: g.titolo, description: g.descrizione, inLanguage: "it-IT", dateModified: g.aggiornata, datePublished: g.aggiornata, author: { "@type": "Organization", name: "Redazione PostiFissi" }, publisher: orgLd, mainEntityOfPage: SITE + url }],
    body: pageHead(crumbs, g.titolo, `${esc(g.descrizione)} · Aggiornata il ${fmtData(g.aggiornata + "T12:00:00+01:00")}`) +
      `<div class="narrow prose">${g.html}<p class="disclaimer">Le guide di PostiFissi sono informazioni generali: per ogni concorso valgono le regole del suo bando ufficiale.</p><p><a class="btn" href="/concorsi/">Cerca i concorsi aperti</a></p></div>`,
  }));
}

// ---------- PAGINE ISTITUZIONALI ----------
for (const [slug, p] of Object.entries(pagine)) {
  const url = `/${slug}/`;
  const crumbs = [{ name: "Home", url: "/" }, { name: p.titolo.split(":")[0], url }];
  const html = p.html.replaceAll("__CONTATTO__", esc(CONTATTO)).replaceAll("__TITOLARE__", esc(TITOLARE));
  write(`${slug}/index.html`, layout({ url, crumbs, nav: url, title: p.titolo, description: p.descrizione, body: pageHead(crumbs, p.titolo, "") + `<div class="narrow prose">${html}</div>` }));
}

// ---------- 404 ----------
write("404.html", layout({
  url: "/404.html", noindex: true, title: "Pagina non trovata", description: "La pagina che cerchi non esiste o è stata spostata.",
  body: pageHead([{ name: "Home", url: "/" }, { name: "Pagina non trovata", url: "/404.html" }], "Pagina non trovata", "Il link potrebbe essere vecchio o il concorso potrebbe essere stato archiviato.") + `<div class="narrow prose"><p><a class="btn" href="/">Torna alla ricerca</a> <a class="btn ghost" href="/archivio/">Vai all'archivio</a></p></div>`,
}));

// ---------- sitemap + robots + headers ----------
const lastmod = NOW.toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
write("_headers", `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
/assets/*
  Cache-Control: public, max-age=86400
/og/*
  Cache-Control: public, max-age=86400
`);

write(".nojekyll", "");
console.log(`PostiFissi: ${concorsi.length} concorsi (${aperti.length} aperti, ${scaduti.length} archiviati), ${urls.length} pagine in sitemap`);
console.log(`Pubblicazione: SITE_URL=${SITE}  BASE_PATH=${BASE_PATH || "(radice)"}  → ${OUT}`);
