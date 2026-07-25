"use strict";
/* Page generator engine for Melinda's Anger Management.
 * NOT part of the served site — emits plain static HTML into /site/.
 * Encodes every Phase 12 validator rule so the output passes the gate. */
const fs = require("fs");
const path = require("path");

const ROOTDIR = path.join(__dirname, "..");
const SITE = path.join(ROOTDIR, "site");

const site = {
  name: "Melinda's Anger Management",
  phone: "+1 855-597-5391",
  phoneHref: "tel:+18555975391",
  email: "derek@hexorasystems.com",
  street: "1234 Main Street",
  city: "Armonk",
  state: "NY",
  zip: "10504",
  domain: "hexorasystems.com",
  geo: "Westchester County",
  areas: ["Armonk", "Pleasantville", "Mount Kisco", "Yonkers", "Bedford", "Scarsdale"],
  ctaPrimary: "Call Melinda's Anger Management Today",
  ctaSecondary: "Request a Free Estimate",
  chatEmbed: '<script src="https://widgets.leadconnectorhq.com/loader.js" data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" data-widget-id="69d95aea9a7ac3d3245191cd"></script>',
  formId: "popup-xHJhkUk8Wps0ag0Dokml",
};
const BASE = "https://" + site.domain;

// ---- ledger capture (uniqueness enforced) ----
const anchorRows = []; // {source, destination, anchor}
const anchorSeen = new Map();
function reg(source, destination, anchor) {
  if (anchorSeen.has(anchor)) {
    throw new Error(`DUPLICATE ANCHOR "${anchor}"\n  first: ${anchorSeen.get(anchor)}\n  again: ${source} -> ${destination}`);
  }
  anchorSeen.set(anchor, `${source} -> ${destination}`);
  anchorRows.push({ source, destination, anchor });
}
const contentLedger = []; // {url, angle, details}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escAttr(s) {
  return esc(s).replace(/"/g, "&quot;");
}

// url path (with trailing slash) for a slug; home is "/"
function urlOf(slug) {
  return slug === "" ? "/" : "/" + slug + "/";
}
// ROOT prefix: "./" for depth-0 (home, 404), "../" for depth-1 pages
function rootFor(slug) {
  return slug === "" ? "./" : "../";
}
// internal href from a page to a destination slug, using ROOT-relative paths
function href(fromSlug, destSlug) {
  const root = rootFor(fromSlug);
  return destSlug === "" ? root : root + destSlug + "/";
}

// A contextual (ledgered, uniqueness-checked) in-body link.
function ctxLink(fromSlug, destSlug, anchor) {
  reg(urlOf(fromSlug), urlOf(destSlug), anchor);
  return `<a href="${href(fromSlug, destSlug)}">${esc(anchor)}</a>`;
}
// A CTA/action button link (class="btn ..."), exempt from anchor-uniqueness.
function btn(fromSlug, destSlug, label, cls) {
  return `<a class="btn ${cls}" href="${href(fromSlug, destSlug)}">${esc(label)}</a>`;
}
// The free-estimate CTA (opens GHL popup; keeps href fallback to /contact).
function estimateBtn(fromSlug, cls) {
  return `<a class="btn ${cls} request-estimate-cta" href="${href(fromSlug, "contact")}">${esc(site.ctaSecondary)}</a>`;
}
function callBtn(cls) {
  return `<a class="btn ${cls}" href="${site.phoneHref}">Call ${site.phone}</a>`;
}
function outboundLink(url, anchor) {
  return `<a href="${escAttr(url)}" target="_blank" rel="noopener nofollow">${esc(anchor)}</a>`;
}

const CK = '<span class="ck" aria-hidden="true">✓</span>';

// ---------- shared chrome ----------
function head(page) {
  const root = rootFor(page.slug);
  const url = urlOf(page.slug);
  const canonical = BASE + url;
  const ogImg = BASE + "/assets/img/" + (page.ogImg || "og-default.webp");
  const lcpPreload = page.preload
    ? `\n  <link rel="preload" as="image" href="${root}assets/img/${page.preload}">`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${escAttr(page.metaDesc)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#0f2a43">
  <link rel="icon" type="image/svg+xml" href="${root}assets/img/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${root}assets/img/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="${root}assets/img/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${root}assets/img/apple-touch-icon.png">
  <link rel="manifest" href="${root}site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escAttr(site.name)}">
  <meta property="og:title" content="${escAttr(page.title)}">
  <meta property="og:description" content="${escAttr(page.metaDesc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(page.title)}">
  <meta name="twitter:description" content="${escAttr(page.metaDesc)}">
  <meta name="twitter:image" content="${ogImg}">${lcpPreload}
  <link rel="stylesheet" href="${root}assets/css/main.css">
${page.schema.map((s) => `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n  </script>`).join("\n")}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(page.slug)}
`;
}

function header(slug) {
  const root = rootFor(slug);
  return `<header class="site-header">
  <div class="container">
    <a class="brand" href="${href(slug, "")}">
      <img src="${root}assets/img/favicon.svg" alt="Melinda's Anger Management logo" width="34" height="34">
      <span>Melinda's Anger<br>Management</span>
    </a>
    <nav class="main-nav" aria-label="Primary">
      <ul>
        <li><a href="${href(slug, "")}">Home</a></li>
        <li><a href="${href(slug, "services")}">Services</a></li>
        <li><a href="${href(slug, "about")}">About</a></li>
        <li><a href="${href(slug, "contact")}">Contact</a></li>
      </ul>
      <span class="header-cta">${callBtn("btn-primary")}</span>
    </nav>
  </div>
</header>`;
}

function footer(slug) {
  const cats = require("./data").pages.filter((p) => p.type === "category");
  const priorities = ["drainage-service-westchester-ny", "water-heater-installation-westchester-ny", "emergency-plumbing-repair-westchester-ny", "drain-cleaning-westchester-ny"];
  const byslug = {};
  require("./data").pages.forEach((p) => (byslug[p.slug] = p));
  const priLinks = priorities.map((s) => `<li><a href="${href(slug, s)}">${esc(byslug[s].canonical)}</a></li>`).join("\n        ");
  const catLinks = cats.map((c) => `<li><a href="${href(slug, c.slug)}">${esc(c.canonical)}</a></li>`).join("\n        ");
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <img src="${rootFor(slug)}assets/img/favicon.svg" alt="Melinda's Anger Management plumbing logo" width="40" height="40">
        <p><strong style="color:#fff">${esc(site.name)}</strong><br>Licensed &amp; insured plumbing, based in ${site.city} and serving ${site.geo}, ${site.state}.</p>
        <p>${site.street}<br>${site.city}, ${site.state} ${site.zip}<br>
        <a href="${site.phoneHref}">${site.phone}</a><br>
        <a href="mailto:${site.email}">${site.email}</a></p>
      </div>
      <div class="footer-col">
        <h3 class="foot-h">Explore</h3>
        <ul>
          <li><a href="${href(slug, "")}">Home</a></li>
          <li><a href="${href(slug, "services")}">Services</a></li>
          <li><a href="${href(slug, "about")}">About</a></li>
          <li><a href="${href(slug, "contact")}">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="foot-h">Popular Services</h3>
        <ul>
        ${priLinks}
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="foot-h">Service Categories</h3>
        <ul>
        ${catLinks}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${esc(site.name)}. Licensed &amp; insured.</span>
      <span>Serving ${site.areas.join(", ")}.</span>
    </div>
  </div>
</footer>
${site.chatEmbed}
${estimatePopup(slug)}
</body>
</html>`;
}

// GHL free-estimate popup embed + suppression/reopen control (Phase 10).
function estimatePopup(slug) {
  const iframe = `<iframe src="https://go.serviceharvest.com/widget/form/xHJhkUk8Wps0ag0Dokml" style="display:none;width:100%;height:100%;border:none;border-radius:8px" id="${site.formId}" data-layout="{'id':'POPUP'}" data-trigger-type="click" data-trigger-value=".request-estimate-cta" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="Free Estimate Form" data-height="1050" data-layout-iframe-id="${site.formId}" data-form-id="xHJhkUk8Wps0ag0Dokml" title="Free Estimate Form" data-modal-height="500"></iframe>`;
  const script = `<script src="https://go.serviceharvest.com/js/form_embed.js"></script>
<script>
(function () {
  var POPUP_ID = "${site.formId}";
  var allowShow = false;
  function setDisp(id, val) { var el = document.getElementById(id); if (el) el.style.setProperty("display", val, "important"); }
  function hidePopup() {
    if (allowShow) return;
    setDisp(POPUP_ID + "-overlay", "none");
    setDisp(POPUP_ID + "-wrapper", "none");
  }
  var observer = new MutationObserver(hidePopup);
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
  hidePopup();
  [50, 200, 500, 1000, 2000, 4000].forEach(function (ms) { setTimeout(hidePopup, ms); });
  document.addEventListener("click", function (e) {
    if (e.target.closest(".request-estimate-cta")) {
      e.preventDefault();
      allowShow = true;
      setDisp(POPUP_ID + "-overlay", "flex");
      setDisp(POPUP_ID + "-div", "block");
      setDisp(POPUP_ID + "-wrapper", "block");
    }
  });
})();
</script>`;
  return iframe + "\n" + script;
}

function trustStrip() {
  const items = ["Licensed & Insured", "Same-Day Service Available", "Upfront Pricing", "15+ Years of Experience", "Locally Owned & Operated"];
  return `<section class="trust-strip"><div class="container"><ul>${items.map((t) => `<li>${CK}${esc(t)}</li>`).join("")}</ul></div></section>`;
}

function heroBadges() {
  const items = ["Licensed & Insured", "Same-Day Service", "Upfront Pricing", "Clean, Respectful Techs"];
  return `<ul class="trust-badges">${items.map((t) => `<li>${CK}${esc(t)}</li>`).join("")}</ul>`;
}

// gradient hero for interior pages
function interiorHero(page) {
  return `<section class="hero">
    <div class="container">
      <h1>${esc(page.h1)}</h1>
      <p class="lede">${esc(page.subhead)}</p>
      <div class="btn-row">${callBtn("btn-primary btn-lg")}${estimateBtn(page.slug, "btn-secondary btn-lg")}</div>
      ${heroBadges()}
    </div>
  </section>`;
}

function heroMediaBand(page) {
  if (!page.hero) return "";
  const root = rootFor(page.slug);
  return `<section class="section hero-media"><div class="container">
    <figure class="framed"><img src="${root}assets/img/${page.hero.img}" alt="${escAttr(page.hero.alt)}" width="1200" height="630" fetchpriority="high"></figure>
  </div></section>`;
}

function breadcrumb(page) {
  const root = rootFor(page.slug);
  const items = [`<li><a href="${root}">Home</a></li>`, `<li><a href="${href(page.slug, "services")}">Services</a></li>`];
  if (page.type === "service" && page.parentSlug !== "plumber") {
    const parent = require("./data").pages.find((p) => p.slug === page.parentSlug);
    items.push(`<li><a href="${href(page.slug, parent.slug)}">${esc(parent.canonical)}</a></li>`);
  }
  items.push(`<li aria-current="page">${esc(page.canonical)}</li>`);
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><div class="container"><ol>${items.join("")}</ol></div></nav>`;
}

function toc(sections) {
  const links = sections.map((s) => `<li><a href="#${s.id}">${esc(s.h2)}</a></li>`).join("");
  return `<nav class="toc" aria-label="On this page"><p class="toc-title">On this page</p><ul>${links}</ul></nav>`;
}

function renderBlocks(blocks) {
  return blocks.map((b) => {
    if (b.p) return `<p>${b.p}</p>`;
    if (b.checklist) return `<ul class="checklist">${b.checklist.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    if (b.ul) return `<ul>${b.ul.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
    return "";
  }).join("\n      ");
}

function midCta(slug, title, text) {
  return `<section class="section section-deep"><div class="container">
    <div class="cta-banner amber">
      <p class="cta-title">${esc(title)}</p>
      <p>${esc(text)}</p>
      <div class="btn-row">${callBtn("btn-secondary btn-lg")}${estimateBtn(slug, "btn-ghost btn-lg")}</div>
    </div>
  </div></section>`;
}

function finalCta(slug, title, text) {
  return `<section class="section-deep"><div class="container">
    <div class="cta-banner">
      <p class="cta-title">${esc(title)}</p>
      <p>${esc(text)}</p>
      <div class="btn-row">${callBtn("btn-primary btn-lg")}${estimateBtn(slug, "btn-secondary btn-lg")}</div>
    </div>
  </div></section>`;
}

function faqSection(page) {
  const items = page.faqs.map((f) => `<div class="faq-item"><h3>${esc(f.q)}</h3><p>${f.a}</p></div>`).join("\n      ");
  return `<section class="section section-alt" id="faq"><div class="container">
    <span class="eyebrow">FAQ</span>
    <h2>Frequently asked questions</h2>
    <div class="faq-list">
      ${items}
    </div>
  </div></section>`;
}

function backBand(page) {
  let target, label;
  if (page.type === "category" || page.parentSlug === "plumber") { target = ""; label = "Back to Home"; }
  else { const parent = require("./data").pages.find((p) => p.slug === page.parentSlug); target = parent.slug; label = "Back to " + parent.canonical; }
  let rel = "";
  if (page.related) {
    const r = page.related;
    rel = `<p>${esc(r.lead)} ${ctxLink(page.slug, r.slug, r.anchor)} ${esc(r.tail)}</p>`;
  }
  return `<section class="section"><div class="container">
    ${rel}
    <div class="btn-row">${btn(page.slug, target, label, "btn-ghost")}${btn(page.slug, "services", "See all our services", "btn-secondary")}</div>
  </div></section>`;
}

module.exports = {
  fs, path, SITE, site, BASE, ROOTDIR,
  anchorRows, contentLedger, reg,
  esc, escAttr, urlOf, rootFor, href, ctxLink, btn, estimateBtn, callBtn, outboundLink, CK,
  head, header, footer, trustStrip, heroBadges, interiorHero, heroMediaBand,
  breadcrumb, toc, renderBlocks, midCta, finalCta, faqSection, backBand,
};
