"use strict";
const E = require("./engine");
const { pages, homepage, hub, about, contact, categories, services } = require("./data");
const { fs, path, SITE, site, BASE, esc, escAttr, urlOf, rootFor, href, ctxLink, btn, estimateBtn, callBtn, outboundLink, CK } = E;
const crypto = require("crypto");

const byslug = {}; pages.forEach((p) => (byslug[p.slug] = p));
const stripTags = (s) => String(s).replace(/<[^>]+>/g, "");

// ---------- schema ----------
const businessNode = {
  "@type": "Plumber",
  "@id": BASE + "/#business",
  name: site.name,
  image: BASE + "/assets/img/hero-home.webp",
  url: BASE + "/",
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.state, postalCode: site.zip, addressCountry: "US" },
  areaServed: site.areas.map((a) => ({ "@type": "City", name: a + ", " + site.state })),
  sameAs: ["https://www.facebook.com/serviceharvest"],
};
const websiteNode = { "@type": "WebSite", "@id": BASE + "/#website", url: BASE + "/", name: site.name, publisher: { "@id": BASE + "/#business" } };

function crumbList(page) {
  const items = [{ name: "Home", url: BASE + "/" }, { name: "Services", url: BASE + "/services/" }];
  if (page.type === "service" && page.parentSlug !== "plumber") {
    const parent = byslug[page.parentSlug];
    items.push({ name: parent.canonical, url: BASE + urlOf(parent.slug) });
  }
  if (page.type === "service" || page.type === "category") items.push({ name: page.canonical, url: BASE + urlOf(page.slug) });
  else if (page.type === "hub") items.push({ name: "Services", url: BASE + "/services/" });
  else if (page.type === "about") items.push({ name: "About", url: BASE + "/about/" });
  else if (page.type === "contact") items.push({ name: "Contact", url: BASE + "/contact/" });
  return {
    "@type": "BreadcrumbList", "@id": BASE + urlOf(page.slug) + "#breadcrumb",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}
function faqNode(page) {
  return { "@type": "FAQPage", "@id": BASE + urlOf(page.slug) + "#faq", mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) } })) };
}
function webPageNode(page, extraType) {
  const url = BASE + urlOf(page.slug);
  return { "@type": extraType || "WebPage", "@id": url + "#webpage", url, name: page.title, description: page.metaDesc, isPartOf: { "@id": BASE + "/#website" }, about: { "@id": BASE + "/#business" } };
}
function serviceNode(page) {
  return { "@type": "Service", "@id": BASE + urlOf(page.slug) + "#service", name: page.canonical, serviceType: page.canonical, url: BASE + urlOf(page.slug), description: page.metaDesc, provider: { "@id": BASE + "/#business" }, areaServed: site.areas.map((a) => ({ "@type": "City", name: a + ", " + site.state })) };
}
function buildSchema(page) {
  const graph = [];
  if (page.type === "home") {
    graph.push(businessNode, websiteNode, webPageNode(page), crumbList(page), faqNode(page));
  } else if (page.type === "hub") {
    graph.push(webPageNode(page, "CollectionPage"), crumbList(page), { "@id": BASE + "/#business" },
      { "@type": "ItemList", itemListElement: [...categories, ...services].map((s, i) => ({ "@type": "ListItem", position: i + 1, url: BASE + urlOf(s.slug), name: s.canonical })) });
  } else if (page.type === "about") {
    graph.push(webPageNode(page, "AboutPage"), crumbList(page), { "@id": BASE + "/#business" });
  } else if (page.type === "contact") {
    graph.push(webPageNode(page, "ContactPage"), crumbList(page), { "@id": BASE + "/#business" });
  } else { // service / category
    graph.push(serviceNode(page), webPageNode(page), crumbList(page), faqNode(page));
  }
  return [{ "@context": "https://schema.org", "@graph": graph }];
}

// ---------- content blocks (page-aware) ----------
function renderBlocks(page, blocks) {
  return blocks.map((b) => {
    if (b.childlist) {
      const lis = page.childrenLinks.map((c) => `<li>${ctxLink(page.slug, c.slug, c.anchor)}${c.desc ? " — " + esc(c.desc) : ""}</li>`).join("");
      return `<ul class="checklist">${lis}</ul>`;
    }
    if (b.outbound) {
      const o = page.outbound;
      return `<p>${esc(o.lead)} ${outboundLink(o.url, o.anchor)} ${esc(o.tail)}</p>`;
    }
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.checklist) return `<ul class="checklist">${b.checklist.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (b.ul) return `<ul>${b.ul.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
    return "";
  }).join("\n      ");
}

function contentSection(page, sec, i) {
  const bg = i % 2 === 0 ? "section" : "section section-alt";
  return `<section class="${bg}"><div class="container"><div class="content-section">
      <h2 id="s${i}">${esc(sec.h2)}</h2>
      ${renderBlocks(page, sec.blocks)}
    </div></div></section>`;
}

// ---------- page renderers ----------
function renderServiceOrCategory(page) {
  page.schema = buildSchema(page);
  const tocSecs = page.sections.map((s, i) => ({ id: "s" + i, h2: s.h2 }));
  let main = E.breadcrumb(page) + "\n" + E.interiorHero(page) + "\n";
  if (page.hero) main += E.heroMediaBand(page) + "\n";
  // intro + toc band
  main += `<section class="section section-alt"><div class="container"><div class="prose">
      ${page.intro.map((p) => `<p>${esc(p)}</p>`).join("\n      ")}
      ${E.toc(tocSecs)}
    </div></div></section>\n`;
  // 5 content sections with a mid CTA after the 2nd
  page.sections.forEach((sec, i) => {
    main += contentSection(page, sec, i) + "\n";
    if (i === 1) main += E.midCta(page.slug, "Have a plumbing problem right now?", "We offer same-day service across Westchester County and upfront pricing on every job. Let's get it sorted.") + "\n";
  });
  main += E.faqSection(page) + "\n";
  main += E.backBand(page) + "\n";
  main += E.finalCta(page.slug, "Ready when you are", `Call ${site.name} for ${page.canonical.toLowerCase()} in Westchester County, or request a free estimate and we'll get right back to you.`);
  return wrap(page, main);
}

function renderHome(page) {
  page.schema = buildSchema(page);
  const root = rootFor("");
  const hero = `<section class="hero hero-bg" style="--hero-img:url('../img/hero-home.webp')">
    <div class="container"><div class="hero-inner">
      <h1>${esc(page.h1)}</h1>
      <p class="lede">${esc(page.subhead)}</p>
      <div class="btn-row">${callBtn("btn-primary btn-lg")}${estimateBtn("", "btn-secondary btn-lg")}</div>
      ${E.heroBadges()}
    </div></div>
  </section>`;
  const why = `<section class="section section-alt"><div class="container">
    <h2>Why Westchester homeowners call us</h2>
    <div class="grid grid-2" style="margin-top:1.4rem">
      ${page.whyChoose.map((w) => `<div class="feature"><span class="ico" aria-hidden="true">${CK}</span><div><h3>${esc(w.h)}</h3><p>${esc(w.p)}</p></div></div>`).join("\n      ")}
    </div></div></section>`;
  const reviews = `<section class="section"><div class="container">
    <h2>What our customers say</h2>
    <div class="reviews-embed" role="note"><p>Our Google reviews will appear here. <!-- GHL review widget placeholder --></p></div>
  </div></section>`;
  const prio = page.priorities.map((pr, i) => {
    const dest = byslug[pr.slug];
    const bg = i % 2 === 0 ? "section section-alt" : "section";
    const reverse = i % 2 === 1 ? " reverse" : "";
    const link = ctxLink("", pr.slug, pr.anchor);
    const paras = pr.paras.map((t, idx) => idx === pr.paras.length - 1
      ? `<p>${esc(t)} Learn more about ${link}.</p>`
      : `<p>${esc(t)}</p>`).join("\n        ");
    return `<section class="${bg}"><div class="container"><div class="split${reverse}">
      <div class="split-media"><figure class="figure"><img src="${root}assets/img/${pr.img}" alt="${escAttr(dest.hero ? dest.hero.alt : pr.h2)}" width="600" height="315" loading="lazy"></figure></div>
      <div class="split-body"><h2>${esc(pr.h2)}</h2>
        ${paras}
        <div class="btn-row">${btn("", pr.slug, "Learn More", "btn-ghost")}${estimateBtn("", "btn-secondary")}</div>
      </div>
    </div></div></section>`;
  }).join("\n");
  const local = `<section class="section-deep"><div class="container">
    <h2>Serving Armonk and all of Westchester County</h2>
    <p>We're based in ${site.city} and proud to serve homeowners and small businesses across the county. If you're in one of these communities, we're your local plumber:</p>
    <ul class="checklist" style="columns:2;max-width:36rem">${site.areas.map((a) => `<li>${esc(a)}, ${site.state}</li>`).join("")}</ul>
    <p>Don't see your town? Give us a call — if you're in Westchester, chances are we can help.</p>
  </div></section>`;
  const process = `<section class="section section-alt"><div class="container">
    <h2>How we work</h2>
    <div class="grid grid-3" style="margin-top:1.4rem">
      <div class="card"><h3>1. Diagnose</h3><p>We find the real cause of the problem instead of guessing — so the fix actually lasts.</p></div>
      <div class="card"><h3>2. Explain &amp; price</h3><p>We walk you through your options in plain language and give you upfront pricing before any work starts.</p></div>
      <div class="card"><h3>3. Fix it right</h3><p>We do the job cleanly and correctly, then leave your home the way we found it.</p></div>
    </div></div></section>`;
  const creds = `<section class="section"><div class="container">
    <h2>Licensed, insured, and local</h2>
    <p>Melinda's Anger Management is a Westchester County licensed plumber, fully insured, with over 15 years of experience in residential and light commercial plumbing. We're a locally owned small business — the people who answer the phone are the people who show up at your door.</p>
    <ul class="trust-badges" style="margin-top:1rem">${["Licensed & Insured", "15+ Years of Experience", "Locally Owned & Operated", "Upfront Pricing", "Clean, Respectful Technicians"].map((t) => `<li style="color:var(--navy)">${CK}${esc(t)}</li>`).join("")}</ul>
  </div></section>`;
  const map = `<section class="section section-alt"><div class="container">
    <h2>Find us in Armonk</h2>
    <p>${site.street}, ${site.city}, ${site.state} ${site.zip}</p>
    <div class="map-embed" role="note"><p>Our Google Business Profile map will appear here. <!-- GHL / Google Business Profile map embed placeholder --></p></div>
  </div></section>`;
  const faq = E.faqSection(page).replace('class="section section-alt"', 'class="section"'); // keep alternation (prev is alt/map)
  const finalCta = E.finalCta("", "Need a plumber in Westchester County?", "Call us for same-day and emergency service, or request a free estimate. We answer the phone and show up when promised.");
  const main = [hero, E.trustStrip(), why, reviews, prio, local, process, creds, map, faq, finalCta].join("\n");
  return wrap(page, main);
}

function renderHub(page) {
  page.schema = buildSchema(page);
  const card = (s) => `<div class="card"><h3>${ctxLink("services", s.slug, s.canonical)}</h3><p>${esc(s.subhead || s.metaDesc)}</p>${btn("services", s.slug, "Learn More", "btn-ghost")}</div>`;
  let bands = [];
  bands.push(E.interiorHero({ slug: "services", h1: page.h1, subhead: page.intro }));
  // 5 category groups
  categories.forEach((cat) => {
    const kids = services.filter((s) => s.parent === cat.slug);
    bands.push(`<div class="container">
      <h2>${ctxLink("services", cat.slug, cat.canonical)}</h2>
      <p>${esc(cat.subhead)}</p>
      <div class="grid grid-3" style="margin-top:1.3rem">${kids.map(card).join("")}</div>
    </div>`);
  });
  // primary bucket, sub-grouped
  const prim = (slugs) => slugs.map((sl) => card(byslug[sl]));
  const groups = [
    { h3: "Emergency &amp; Repairs", intro: "Fast help when something breaks, plus everyday repairs to pipes, drains, and fixtures.", slugs: ["emergency-plumbing-repair-westchester-ny", "toilet-repair-westchester-ny", "pipe-repair-westchester-ny", "pipe-replacement-westchester-ny", "repiping-westchester-ny", "water-line-replacement-westchester-ny", "water-main-repair-westchester-ny", "low-water-pressure-repair-westchester-ny", "garbage-disposal-repair-westchester-ny", "outdoor-faucet-repair-westchester-ny"] },
    { h3: "Water Heating &amp; Treatment", intro: "Dependable hot water and better water quality throughout your home.", slugs: ["water-heater-installation-westchester-ny", "tankless-water-heater-installation-westchester-ny", "hot-water-system-repair-westchester-ny", "water-softener-installation-westchester-ny", "water-filtration-system-installation-westchester-ny"] },
    { h3: "Fixtures &amp; Installations", intro: "New fixtures and appliance connections, installed clean and leak-free.", slugs: ["faucet-installation-westchester-ny", "sink-installation-westchester-ny", "fixture-replacement-westchester-ny", "appliance-hook-up-westchester-ny", "kitchen-plumbing-remodeling-westchester-ny", "laundry-room-plumbing-westchester-ny", "rainwater-tank-installation-westchester-ny"] },
    { h3: "Inspections, Maintenance &amp; Commercial", intro: "Keep your system healthy and your business running.", slugs: ["plumbing-inspection-westchester-ny", "plumbing-maintenance-westchester-ny", "backflow-testing-westchester-ny", "commercial-plumbing-services-westchester-ny"] },
  ];
  bands.push(`<div class="container">
    <h2>General Plumbing Services</h2>
    <p>These are the core plumbing services we provide throughout the home — the everyday work that doesn't fall under one of the categories above.</p>
    ${groups.map((g) => `<div style="margin-top:1.8rem"><h3>${g.h3}</h3><p>${esc(g.intro)}</p><div class="grid grid-3" style="margin-top:1rem">${prim(g.slugs).join("")}</div></div>`).join("\n    ")}
  </div>`);
  // wrap bands in alternating sections (hero already a band)
  let main = bands[0] + "\n";
  for (let i = 1; i < bands.length; i++) {
    const bg = i % 2 === 1 ? "section section-alt" : "section";
    main += `<section class="${bg}">${bands[i]}</section>\n`;
  }
  main += E.finalCta("services", "Not sure which service you need?", "Just call and describe what's going on — we'll tell you honestly what it needs and what it'll cost.");
  return wrap(page, main);
}

function renderAbout(page) {
  page.schema = buildSchema(page);
  let main = E.interiorHero({ slug: "about", h1: page.h1, subhead: "A locally owned, licensed plumber that answers the phone and shows up when promised." }) + "\n";
  page.blocks.forEach((b, i) => {
    const bg = i % 2 === 0 ? "section section-alt" : "section";
    main += `<section class="${bg}"><div class="container"><div class="content-section"><h2>${esc(b.h2)}</h2>${b.ps.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div></section>\n`;
  });
  const bgCred = page.blocks.length % 2 === 0 ? "section section-alt" : "section";
  main += `<section class="${bgCred}"><div class="container"><h2>Our credentials</h2><ul class="trust-badges" style="margin-top:1rem">${page.credentials.map((c) => `<li style="color:var(--navy)">${CK}${esc(c)}</li>`).join("")}</ul></div></section>\n`;
  main += E.finalCta("about", "Let's fix your plumbing the right way", "Call us or request a free estimate — we'd be glad to help with whatever your home or business needs.");
  return wrap(page, main);
}

function renderContact(page) {
  page.schema = buildSchema(page);
  let main = E.interiorHero({ slug: "contact", h1: page.h1, subhead: page.intro }) + "\n";
  main += `<section class="section section-alt"><div class="container">
    <div class="grid grid-2">
      <div class="content-section"><h2>Get in touch</h2>
        <p><strong>Phone:</strong> <a href="${site.phoneHref}">${site.phone}</a><br>
        <strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a><br>
        <strong>Address:</strong> ${site.street}, ${site.city}, ${site.state} ${site.zip}</p>
        <p>For plumbing emergencies, calling is the fastest way to reach us — we answer the phone and get to you quickly.</p>
        <div class="btn-row">${callBtn("btn-primary btn-lg")}${estimateBtn("contact", "btn-secondary btn-lg")}</div>
      </div>
      <div class="content-section"><h2>Areas we serve</h2>
        <ul class="checklist">${site.areas.map((a) => `<li>${esc(a)}, ${site.state}</li>`).join("")}</ul>
        <p>Based in ${site.city} and serving all of Westchester County. If you're nearby, give us a call.</p>
      </div>
    </div>
  </div></section>\n`;
  main += `<section class="section"><div class="container"><h2>Request a free estimate</h2>
    <p>Prefer to have us reach out? Request a free estimate and we'll get right back to you with next steps.</p>
    <div class="map-embed" role="note"><p>Our estimate form will open here. <!-- GHL lead form opens via the Request a Free Estimate button --></p></div>
    <div class="btn-row">${estimateBtn("contact", "btn-primary btn-lg")}</div>
  </div></section>\n`;
  main += E.finalCta("contact", "We're ready to help", "Call " + site.phone + " for same-day and emergency plumbing across Westchester County.");
  return wrap(page, main);
}

function wrap(page, main) {
  return E.head(page) + `<main id="main">\n${main}\n</main>\n` + E.footer(page.slug);
}

// ---------- write files ----------
function writeFile(slug, html) {
  const dir = slug === "" ? SITE : path.join(SITE, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

writeFile("", renderHome(homepage));
writeFile("services", renderHub(hub));
writeFile("about", renderAbout(about));
writeFile("contact", renderContact(contact));
categories.forEach((c) => writeFile(c.slug, renderServiceOrCategory(Object.assign(c, { type: "category" }))));
services.forEach((s) => writeFile(s.slug, renderServiceOrCategory(Object.assign(s, { type: "service", parentSlug: s.parent }))));

// 404 page (flat, exempt from validator)
const notFound = E.head({ slug: "", title: "Page Not Found | " + site.name, metaDesc: "The page you were looking for couldn't be found. Return home or call us for plumbing help in Westchester County.", schema: [], ogImg: "og-default.webp" })
  + `<main id="main"><section class="hero"><div class="container"><h1>Page not found</h1><p class="lede">Sorry — that page doesn't exist. Let's get you back on track.</p><div class="btn-row"><a class="btn btn-primary btn-lg" href="./">Back to Home</a><a class="btn btn-secondary btn-lg" href="./services/">See our services</a></div></div></section></main>\n`
  + E.footer("");
fs.writeFileSync(path.join(SITE, "404.html"), notFound.replace(/<link rel="canonical"[^>]*>\n\s*/, ""));

// ---------- sitemap.xml (loc byte-identical to each page canonical) ----------
const smUrls = [homepage, hub, about, contact, ...categories, ...services].map((p) => BASE + urlOf(p.slug));
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  smUrls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`;
fs.writeFileSync(path.join(SITE, "sitemap.xml"), sitemap);

// ---------- IndexNow key ----------
const keyPath = path.join(SITE, "indexnow-key.txt");
if (!fs.existsSync(keyPath)) fs.writeFileSync(keyPath, crypto.randomBytes(24).toString("hex") + "\n");

// ---------- anchor ledger ----------
const ledgerHeader = `# Anchor Text Ledger — Melinda's Anger Management

> Generated in Phase 3/6, updated by every Phase 14 edit. Never regenerate from
> scratch on a later edit — always check against existing entries before adding.
> No anchor text string appears twice (sitewide uniqueness). Source Page and
> Destination Page are exact URL paths — scripts/validate.js parses this table.

| Source Page | Destination Page | Anchor Text | Placement Note |
|---|---|---|---|
`;
const ledgerRows = E.anchorRows.map((r) => `| ${r.source} | ${r.destination} | ${r.anchor} | in-body contextual link |`).join("\n");
fs.writeFileSync(path.join(E.ROOTDIR, "ledgers", "anchor-ledger.md"), ledgerHeader + ledgerRows + "\n");

// ---------- content ledger ----------
function angleFor(p) {
  if (p.type === "home") return "Homepage — 15+ yrs, Armonk-based, priority picks: emergency, water heater, drainage, drain cleaning.";
  if (p.type === "hub") return "Services hub — full directory of all categories and services.";
  if (p.type === "about") return "About — locally owned, Armonk, honest/upfront positioning.";
  if (p.type === "contact") return "Contact — NAP, service areas, estimate form.";
  const localSec = p.sections[2] || p.sections[1];
  const firstP = (localSec.blocks.find((b) => b.p) || { p: "" }).p;
  return firstP.slice(0, 150);
}
const clHeader = `# Content Ledger — Melinda's Anger Management

> Local details/angles used per page (Phase 6), to keep pages from repeating the
> same lead angle. Shared facts are fine; each page needs its own distinct angle.

| Page | Local angle / lead detail used |
|---|---|
`;
const clRows = [homepage, hub, about, contact, ...categories, ...services]
  .map((p) => `| ${urlOf(p.slug)} | ${angleFor(p).replace(/\|/g, "/")} |`).join("\n");
fs.writeFileSync(path.join(E.ROOTDIR, "ledgers", "content-ledger.md"), clHeader + clRows + "\n");

console.log(`Generated ${smUrls.length} pages, ${E.anchorRows.length} anchor-ledger rows.`);
