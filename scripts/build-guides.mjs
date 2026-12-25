// Builds the static guide pages, guides index and sitemap from guides-src/guides.mjs.
// Prices come from frontend/js/benchmarks.js, so guides always match the quote checker.
// Run after editing a guide or a price range:  node scripts/build-guides.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { CATEGORIES, REGIONS, NOT_REGIONAL } from '../frontend/js/benchmarks.js';
import { GUIDES, UPDATED } from '../guides-src/guides.mjs';

const SITE = 'https://getkerbside.co.uk';
const OUT = new URL('../frontend/', import.meta.url);

const byId = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

function category(id) {
  const c = byId[id];
  if (!c) throw new Error(`Unknown category: ${id}`);
  // Guides may only quote evidenced prices (3+ independent sources)
  if (!c.researched) throw new Error(`Category not researched, can't quote it in a guide: ${id}`);
  return c;
}

const gbp = v => `£${v.toLocaleString('en-GB', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2 })}`;
const span = (min, max) => `${gbp(min)}–${gbp(max)}`;

// Same rounding as the checker (app.js): regional ranges rounded to the nearest £5
const regional = (v, factor) => Math.round(v * factor / 5) * 5;

function bounds(id, variant) {
  const c = category(id);
  if (!variant) return c;
  const v = c.variants.options.find(o => o.value === variant);
  if (!v) throw new Error(`Unknown variant ${variant} for ${id}`);
  return v;
}

// Cost bar: the rest-of-UK range on one fixed £0–£1,000 scale, so colour means the same on every guide.
// The gradient is sized to the whole track, so a segment's colour matches its position.
const SCALE_MAX = 1000;
function costBar(min, max) {
  const l = Math.min(min, SCALE_MAX) / SCALE_MAX;
  const w = Math.max(Math.min(max, SCALE_MAX) / SCALE_MAX - l, 0.02);
  const pos = w >= 1 ? 0 : (l / (1 - w)) * 100;
  const pct = v => `${+(v * 100).toFixed(2)}%`;
  return `<span class="cost-bar" aria-hidden="true"><span style="left:${pct(l)};width:${pct(w)};background-size:${+(100 / w).toFixed(2)}% 100%;background-position:${+pos.toFixed(2)}% 0"></span></span>`;
}

const helpers = {
  // National range, e.g. "£450–£750"
  range: (id, variant) => { const b = bounds(id, variant); return span(b.min, b.max); },
  label: id => category(id).label,
  // Price table: one row per job, columns for each region
  table(rows) {
    const regions = [REGIONS.other, REGIONS.london, REGIONS['south-east']];
    const head = `<tr><th>Job</th>${regions.map(r => `<th>${r.label}</th>`).join('')}</tr>`;
    const body = rows.map(row => {
      const [id, variant, label] = Array.isArray(row) ? row : [row];
      const b = bounds(id, variant);
      const fixed = NOT_REGIONAL.has(id);
      const cells = regions.map(r => fixed || r.factor === 1
        ? span(b.min, b.max)
        : span(regional(b.min, r.factor), regional(b.max, r.factor)));
      return `<tr><td>${label || category(id).label}${costBar(b.min, b.max)}</td>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
    }).join('\n');
    return `<div class="table-wrap"><table class="price-table">\n<thead>${head}</thead>\n<tbody>\n${body}\n</tbody>\n</table></div>
<p class="table-note">Total price at a UK independent garage: parts, labour and VAT. Main dealers usually charge more. Each range is built from at least 3 independent published UK prices for the same job, checked October to December 2026. The bar shows the rest-of-UK range on a scale from £0 to £1,000, green to red.</p>`;
  },
  // Source note for a GOV.UK or DVSA fact: the claim gets a * in the text, this goes under the paragraph
  src: (name, url, checked = 'December 2026') =>
    `<p class="source">* Source: <a href="${url}">${name}</a>. Checked ${checked}.</p>`,
  cta: (text = 'Check your quote') =>
    `<p class="guide-cta"><a class="button" href="/">${text}</a></p>`,
};

function page({ title, description, canonical, body }) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="${description}" />
  <title>${title} — Kerbside</title>
  <link rel="canonical" href="${SITE}${canonical}" />
  <link rel="preload" href="/assets/fonts/inter-latin-wght.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/css/style.css" />
</head>
<body>

<header>
  <p class="site-name"><a href="/">Kerbside</a></p>
  <p>Is your repair quote fair? Find out in seconds.</p>
</header>

<main class="legal guide">
${body}
</main>

<footer class="site-footer">
  <p>Kerbside is run by Nick Cox, sole trader, trading as Kerbside.</p>
  <p><a href="/guides/">Guides</a> · <a href="/about">About</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="mailto:hello@getkerbside.co.uk">hello@getkerbside.co.uk</a></p>
</footer>

</body>
</html>
`;
}

const bySlug = Object.fromEntries(GUIDES.map(g => [g.slug, g]));
mkdirSync(new URL('guides/', OUT), { recursive: true });

for (const g of GUIDES) {
  const related = (g.related || []).map(s => {
    if (!bySlug[s]) throw new Error(`Unknown related guide ${s} in ${g.slug}`);
    return `<li><a href="/guides/${s}">${bySlug[s].title}</a></li>`;
  }).join('\n');
  const body = `<p class="breadcrumb"><a href="/guides/">Guides</a></p>
<h1>${g.title}</h1>
<p class="legal-updated">Updated ${UPDATED}</p>
${g.body(helpers)}
${related ? `<h2>Related guides</h2>\n<ul>\n${related}\n</ul>` : ''}
<p class="disclaimer">Prices are typical ranges, not quotes. Your make and model, the parts used and the garage's labour rate can all move a fair price outside them. Kerbside doesn't suggest any garage has acted improperly.</p>`;
  writeFileSync(new URL(`guides/${g.slug}.html`, OUT),
    page({ title: g.title, description: g.description, canonical: `/guides/${g.slug}`, body }));
}

const index = `<h1>Car repair cost guides</h1>
<p>What common repairs cost at UK independent garages, and what to ask before you agree. Every price comes from the same researched ranges as the Kerbside quote checker.</p>
<ul class="guide-list">
${GUIDES.map(g => `<li><a href="/guides/${g.slug}">${g.title}</a><span>${g.description}</span></li>`).join('\n')}
</ul>
${helpers.cta('Check a repair quote')}`;
writeFileSync(new URL('guides/index.html', OUT), page({
  title: 'Car repair cost guides',
  description: 'What common car repairs cost at UK independent garages, with typical price ranges by region.',
  canonical: '/guides/',
  body: index,
}));

const urls = ['/', '/guides/', ...GUIDES.map(g => `/guides/${g.slug}`), '/about', '/privacy', '/terms'];
writeFileSync(new URL('sitemap.xml', OUT), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);

console.log(`Built ${GUIDES.length} guides, index and sitemap (${urls.length} URLs).`);
