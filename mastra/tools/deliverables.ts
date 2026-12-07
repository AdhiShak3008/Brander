import fs from 'node:fs';
import path from 'node:path';
import { buildWebsiteLlmPrompt } from '../agents/website.js';
import { BranderMemory, ShopifyProduct } from '../memory/schema.js';

function esc(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getEffectiveProducts(mem: BranderMemory): ShopifyProduct[] {
  if (mem.shopify?.products && mem.shopify.products.length > 0) {
    return mem.shopify.products;
  }
  const brand = mem.visual?.brand_name || 'Brand';
  const kw = mem.research?.keywords?.primary?.[0] || mem.idea?.category || 'Signature Edition';
  const prefix = brand.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'BRND';
  return [
    {
      id: 'gid://shopify/Product/980121',
      title: `${brand} Flagship Edition`,
      handle: `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-flagship`,
      price_inr: 499,
      compare_at_price_inr: 699,
      sku: `${prefix}-SKU-01`,
      description_html: `<p><strong>${brand} Flagship Edition</strong> â€” Engineered around ${esc(kw)} with verified quality and rapid metro dispatch.</p>`,
      seo_keywords_used: [kw],
      tags: ['d2c-launch', 'cod-available'],
      badge: 'FLAGSHIP',
    },
    {
      id: 'gid://shopify/Product/980122',
      title: `${brand} Twin Pack`,
      handle: `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-twin-pack`,
      price_inr: 899,
      compare_at_price_inr: 1299,
      sku: `${prefix}-SKU-02`,
      description_html: `<p><strong>${brand} Twin Pack</strong> â€” Our most popular value pack for everyday use.</p>`,
      seo_keywords_used: [kw],
      tags: ['d2c-launch', 'popular'],
      badge: 'MOST POPULAR',
    },
    {
      id: 'gid://shopify/Product/980123',
      title: `${brand} Collector's Bundle (3-Pack)`,
      handle: `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-bundle`,
      price_inr: 1299,
      compare_at_price_inr: 1899,
      sku: `${prefix}-SKU-03`,
      description_html: `<p><strong>${brand} Collector's Bundle</strong> â€” Best unit economics with complimentary express shipping.</p>`,
      seo_keywords_used: [kw],
      tags: ['d2c-launch', 'best-value'],
      badge: 'BEST VALUE',
    },
  ];
}

function googleFontsLink(fontPairing?: string): string {
  const raw = (fontPairing || 'Fraunces + Plus Jakarta Sans').split('+').map(s => s.trim());
  const cleanName = (n: string) => n.replace(/\b(Serif|Sans|Bold|Mono)\b/gi, '').trim() || 'Plus Jakarta Sans';
  const families = Array.from(new Set(raw.map(cleanName)))
    .map(f => `family=${encodeURIComponent(f)}:wght@400;600;700;800`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

/**
 * INT-19: Instant Live Website Generator
 */
export function generateLiveStorefrontHtml(mem: BranderMemory): string {
  const brand = mem.visual?.brand_name || 'Brand';
  const concept = mem.visual?.logo_concepts?.[mem.visual?.chosen_concept || 0] || mem.visual?.logo_concepts?.[0];
  const p0 = mem.visual?.palette?.[0] || '#1C1A17';
  const p1 = mem.visual?.palette?.[1] || '#141413';
  const p2 = mem.visual?.palette?.[2] || '#FAF8F5';
  const domain = mem.domains?.recommended || 'brand.in';
  const products = getEffectiveProducts(mem);
  const hero = mem.shopify?.homepage_sections?.hero_banner || {
    headline: concept?.sample_ad_hook || `Meet ${brand}`,
    subheadline: mem.research?.whitespace || 'Crafted for modern Indian buyers.',
    cta_text: `Shop ${brand}`,
  };
  const objections = mem.shopify?.buyer_objections?.length
    ? mem.shopify.buyer_objections
    : [
        {
          objection: 'Why choose this over mass-market alternatives?',
          proof_answer: mem.research?.positioning_wedge || mem.research?.whitespace || 'Built for verifiable quality and durability.',
        },
        {
          objection: 'Is Cash on Delivery & UPI supported?',
          proof_answer: '1-Tap UPI (â‚¹50 instant prepaid off) + verified COD across launch cities.',
        },
        {
          objection: 'How fast is delivery?',
          proof_answer: `Priority dispatch across ${(mem.gtm?.launch_cities || ['Mumbai', 'Bengaluru']).slice(0, 2).join(' & ')}.`,
        },
      ];
  const faqs = mem.seo?.geo_faqs || [];
  const emblem = concept?.custom_svg_elements || '<circle cx="40" cy="40" r="24" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  const headerFont = (mem.visual?.font_pairing || 'Fraunces + Plus Jakarta Sans').split('+')[0].replace(/\b(Serif|Sans|Bold)\b/gi, '').trim();
  const bodyFont = (mem.visual?.font_pairing || 'Fraunces + Plus Jakarta Sans').split('+')[1]?.trim() || 'Plus Jakarta Sans';

  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer_citation_block },
    })),
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} â€” ${esc(concept?.tagline || 'Official Store')}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="stylesheet" href="${googleFontsLink(mem.visual?.font_pairing)}" />
  <script type="application/ld+json">${faqJsonLd}</script>
  <style>
    :root { --primary: ${p0}; --ink: ${p1}; --surface: ${p2}; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: '${esc(bodyFont)}', system-ui, sans-serif; background: var(--surface); color: var(--ink); line-height: 1.55; }
    h1, h2, h3, .brand-title { font-family: '${esc(headerFont)}', Georgia, serif; }
    .topbar { background: var(--primary); color: #fff; text-align: center; padding: 9px 16px; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 14px 32px; border-bottom: 1px solid rgba(0,0,0,0.08); background: #fff; position: sticky; top: 0; z-index: 20; }
    .brand-lockup { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 21px; color: var(--ink); }
    .nav-links { display: flex; gap: 22px; font-size: 13px; font-weight: 600; }
    .nav-links a { color: var(--ink); text-decoration: none; opacity: 0.8; }
    .nav-links a:hover { opacity: 1; }
    .btn { background: var(--primary); color: #fff; border: none; padding: 11px 20px; font-weight: 700; cursor: pointer; border-radius: 7px; font-size: 13px; transition: opacity 0.15s; }
    .btn:hover { opacity: 0.9; }
    .hero { max-width: 1120px; margin: 0 auto; padding: 54px 24px 36px; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 36px; align-items: center; }
    .hero h1 { font-size: 42px; line-height: 1.12; margin: 8px 0 16px; }
    .hero p { font-size: 16px; opacity: 0.85; margin: 0 0 24px; max-width: 540px; }
    .hero-card { background: var(--ink); color: #FFFFFF; padding: 40px 32px; border-radius: 16px; text-align: center; box-shadow: 0 18px 40px rgba(0,0,0,0.14); border: 2px solid var(--primary); }
    .trust-bar { max-width: 1120px; margin: 0 auto; padding: 0 24px 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
    .trust-pill { background: rgba(255,255,255,0.72); border: 1px solid rgba(0,0,0,0.08); border-radius: 8px; padding: 10px 14px; font-size: 12px; font-weight: 600; text-align: center; }
    .section { max-width: 1120px; margin: 0 auto; padding: 36px 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 20px; }
    .card { background: #fff; border: 1px solid rgba(0,0,0,0.09); border-radius: 12px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 4px 16px rgba(0,0,0,0.04); }
    .sku-thumb { background: var(--surface); border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 14px; border: 1px solid rgba(0,0,0,0.06); }
    .badge { display: inline-block; font-size: 11px; font-weight: 800; color: var(--primary); letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px; }
    .price { font-size: 22px; font-weight: 800; margin: 12px 0; color: var(--ink); }
    .strike { text-decoration: line-through; opacity: 0.45; font-size: 14px; margin-left: 8px; font-weight: 500; }
    .save-tag { font-size: 11px; font-weight: 700; color: #15803D; margin-left: 8px; }
    .drawer { position: fixed; right: 0; top: 0; bottom: 0; width: 350px; max-width: 92vw; background: #fff; box-shadow: -8px 0 30px rgba(0,0,0,0.18); padding: 22px; display: none; flex-direction: column; justify-content: space-between; z-index: 50; }
    .drawer.open { display: flex; }
    footer { text-align: center; padding: 28px; font-size: 13px; opacity: 0.75; border-top: 1px solid rgba(0,0,0,0.08); margin-top: 36px; background: #fff; }
    @media (max-width: 768px) { .hero { grid-template-columns: 1fr; } .hero h1 { font-size: 32px; } .nav-links { display: none; } }
  </style>
</head>
<body>
  <div class="topbar">LAUNCHING ACROSS ${(mem.gtm?.launch_cities || ['BENGALURU', 'MUMBAI', 'DELHI NCR']).slice(0, 3).join(' Â· ').toUpperCase()} â€” 1-TAP UPI &amp; COD AVAILABLE</div>
  <header>
    <div class="brand-lockup">
      <svg viewBox="0 0 80 80" width="32" height="32" style="color: var(--primary)">${emblem}</svg>
      <span class="brand-title">${esc(brand)}</span>
    </div>
    <nav class="nav-links">
      <a href="#catalog">Shop</a>
      <a href="#proof">Why ${esc(brand)}</a>
      <a href="#faq">FAQ</a>
    </nav>
    <button class="btn" onclick="toggleCart()">Cart (<span id="cartCount">0</span>)</button>
  </header>

  <section class="hero">
    <div>
      <div class="badge">${esc(concept?.mood || 'SIGNATURE EDITION')}</div>
      <h1>${esc(hero.headline)}</h1>
      <p>${esc(hero.subheadline)}</p>
      <a href="#catalog"><button class="btn">${esc(hero.cta_text || `Shop ${brand}`)}</button></a>
    </div>
    <div class="hero-card">
      <svg viewBox="0 0 80 80" width="86" height="86" style="color: var(--surface)">${emblem}</svg>
      <h3 style="margin: 14px 0 6px; color: #FFFFFF; font-size: 24px;">${esc(brand)}</h3>
      <div style="font-size: 12px; letter-spacing: 0.1em; color: var(--surface); opacity: 0.9;">${esc(concept?.packaging_caption || 'VERIFIED QUALITY Â· SMALL BATCH')}</div>
    </div>
  </section>

  <div class="trust-bar">
    <div class="trust-pill">âš¡ 1-Tap UPI &amp; COD Available</div>
    <div class="trust-pill">ðŸšš Express Dispatch in ${(mem.gtm?.launch_cities || ['Metro Hubs']).slice(0, 2).join(' &amp; ')}</div>
    <div class="trust-pill">ðŸ›¡ï¸ 100% Quality Guarantee</div>
  </div>

  <section id="catalog" class="section">
    <h2 style="font-size:28px;margin-bottom:18px;">Shop ${esc(brand)}</h2>
    <div class="grid">
      ${products
        .map((p, i) => {
          const savePct = p.compare_at_price_inr > p.price_inr
            ? Math.round(((p.compare_at_price_inr - p.price_inr) / p.compare_at_price_inr) * 100)
            : 0;
          return `
      <div class="card">
        <div>
          <div class="sku-thumb">
            <svg viewBox="0 0 80 80" width="48" height="48" style="color: var(--primary)">${emblem}</svg>
          </div>
          <div class="badge">${esc(p.badge)}</div>
          <h3 style="margin: 0 0 8px; font-size: 19px;">${esc(p.title)}</h3>
          <div style="font-size: 13px; opacity: 0.85;">${p.description_html}</div>
        </div>
        <div>
          <div class="price">â‚¹${p.price_inr}<span class="strike">â‚¹${p.compare_at_price_inr}</span>${savePct > 0 ? `<span class="save-tag">SAVE ${savePct}%</span>` : ''}</div>
          <button class="btn" style="width: 100%;" onclick="addToCart(${i})">Add to Cart â€” â‚¹${p.price_inr}</button>
        </div>
      </div>`;
        })
        .join('')}
    </div>
  </section>

  <section id="proof" class="section">
    <h2 style="font-size:26px;margin-bottom:18px;">Why Customers Trust ${esc(brand)}</h2>
    <div class="grid">
      ${objections.map(o => `<div class="card"><strong>${esc(o.objection)}</strong><p style="font-size:13px;margin:8px 0 0;opacity:0.85;">${esc(o.proof_answer)}</p></div>`).join('')}
    </div>
  </section>

  ${
    faqs.length
      ? `<section id="faq" class="section">
    <h2 style="font-size:26px;margin-bottom:18px;">Frequently Asked Questions</h2>
    <div class="grid">
      ${faqs.slice(0, 4).map(f => `<div class="card"><strong>${esc(f.question)}</strong><p style="font-size:13px;margin:8px 0 0;opacity:0.85;">${esc(f.answer_citation_block)}</p></div>`).join('')}
    </div>
  </section>`
      : ''
  }

  <footer><strong>${esc(brand)}</strong> Â· ${esc(domain)} Â· Generated by Brander (Brander)</footer>

  <div id="cartDrawer" class="drawer">
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid #eee;">
        <h3 style="margin:0;">Your Bag</h3>
        <button onclick="toggleCart()" style="border:none;background:none;font-size:18px;cursor:pointer;">âœ•</button>
      </div>
      <div id="cartItems" style="margin-top:16px;font-size:14px;">Your cart is empty.</div>
    </div>
    <div>
      <div style="font-weight:800;font-size:18px;margin-bottom:10px;">Total: â‚¹<span id="cartTotal">0</span></div>
      <button class="btn" style="width:100%;" onclick="alert('Demo checkout: 1-Tap UPI / COD ready for ${esc(domain)}!')">Checkout with UPI / COD</button>
    </div>
  </div>

  <script>
    const PRODUCTS = ${JSON.stringify(products.map(p => ({ title: p.title, price: p.price_inr })))};
    const cart = [];
    function toggleCart() { document.getElementById('cartDrawer').classList.toggle('open'); }
    function addToCart(i) { cart.push(PRODUCTS[i]); renderCart(); document.getElementById('cartDrawer').classList.add('open'); }
    function renderCart() {
      document.getElementById('cartCount').textContent = cart.length;
      document.getElementById('cartTotal').textContent = cart.reduce((s, x) => s + x.price, 0);
      document.getElementById('cartItems').innerHTML = cart.length
        ? cart.map(x => '<div style="padding:8px 0;border-bottom:1px solid #eee;">' + x.title + ' â€” <b>â‚¹' + x.price + '</b></div>').join('')
        : 'Your cart is empty.';
    }
  </script>
</body>
</html>`;
}

/**
 * INT-20: Shopify Admin Products CSV Exporter
 */
export function exportShopifyProductsCSV(mem: BranderMemory): string {
  const brand = mem.visual?.brand_name || 'Brand';
  const products = getEffectiveProducts(mem);
  const csvEsc = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const headers = [
    'Handle',
    'Title',
    'Body (HTML)',
    'Vendor',
    'Tags',
    'Published',
    'Variant SKU',
    'Variant Price',
    'Variant Compare At Price',
    'Status',
  ];
  const rows = products.map(p => [
    csvEsc(p.handle),
    csvEsc(p.title),
    csvEsc(p.description_html),
    csvEsc(brand),
    csvEsc(p.tags.join(', ')),
    'TRUE',
    csvEsc(p.sku),
    p.price_inr,
    p.compare_at_price_inr,
    'active',
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

/**
 * INT-21: Printable Brand Book (HTML -> Save as PDF)
 */
export function generateBrandBookHtml(mem: BranderMemory): string {
  const brand = mem.visual?.brand_name || 'Brand';
  const concept = mem.visual?.logo_concepts?.[mem.visual?.chosen_concept || 0] || mem.visual?.logo_concepts?.[0];
  const p0 = mem.visual?.palette?.[0] || '#1C1A17';
  const p1 = mem.visual?.palette?.[1] || '#141413';
  const p2 = mem.visual?.palette?.[2] || '#FAF8F5';
  const emblem = concept?.custom_svg_elements || '<circle cx="40" cy="40" r="24" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  const mono = concept?.monogram_svg || emblem;
  const pattern = concept?.pattern_svg || '';
  const products = getEffectiveProducts(mem);
  const comp = mem.research?.compliance_profile;

  const sell = mem.bible?.b2b_sell_sheet || {
    headline: `${brand} â€” Retail & Quick-Commerce Partner Sheet`,
    mrp_range_inr: `â‚¹${products[0]?.price_inr || 499} â€“ â‚¹${products[2]?.price_inr || 1299}`,
    retailer_margin_pct: '28% â€“ 35% Margin on MRP',
    moq_units: 50,
    shelf_life_or_warranty: '18-Month Shelf Stability / Quality Guarantee',
    pitch_bullets: [
      `Positioning Wedge: ${mem.research?.positioning_wedge || mem.research?.whitespace || 'High-contrast category challenger'}`,
      `Target Hubs: ${(mem.gtm?.launch_cities || ['Mumbai', 'Bengaluru']).slice(0, 3).join(', ')}`,
      `Compliance: ${comp?.trademark_class || 'GST & Legal Metrology Ready'}`,
    ],
  };

  const roadmap = mem.bible?.roadmap_90d?.length
    ? mem.bible.roadmap_90d
    : [
        { window: 'Days 01 â€“ 14', title: `Launch ${mem.domains?.recommended || 'Storefront'} & Initial 3 SKUs`, kpi: 'UPI Checkout > 94%' },
        { window: 'Days 15 â€“ 30', title: 'Run Metro Reel Tests & Creator Seeding', kpi: 'CTR > 2.2% Â· Initial CAC < â‚¹185' },
        { window: 'Days 31 â€“ 90', title: 'Scale Winning Bundles & GEO Search Citations', kpi: 'ROAS > 3.0x' },
      ];

  const headerFont = (mem.visual?.font_pairing || 'Fraunces + Plus Jakarta Sans').split('+')[0].replace(/\b(Serif|Sans|Bold)\b/gi, '').trim();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(brand)} â€” Official Brand Book</title>
  <link rel="stylesheet" href="${googleFontsLink(mem.visual?.font_pairing)}" />
  <style>
    body { font-family: system-ui, sans-serif; color: #18181b; max-width: 920px; margin: 24px auto; padding: 0 20px; line-height: 1.55; background: #fafafa; }
    h1, h2, h3 { font-family: '${esc(headerFont)}', Georgia, serif; }
    .banner { background: ${p1}; color: ${p2}; padding: 30px; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; border-bottom: 4px solid ${p0}; }
    .swatch-row { display: flex; gap: 16px; margin: 12px 0; flex-wrap: wrap; }
    .swatch { border: 1px solid #d4d4d8; border-radius: 8px; padding: 10px; width: 155px; background: #fff; }
    .swatch-box { height: 50px; border-radius: 6px; margin-bottom: 6px; border: 1px solid rgba(0,0,0,0.1); }
    .card { border: 1px solid #e4e4e7; border-radius: 10px; padding: 18px; margin: 14px 0; background: #fff; }
    .asset-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 10px; }
    .asset-box { border: 1px solid #e4e4e7; border-radius: 8px; padding: 14px; text-align: center; background: ${p2}; }
    @media print { .no-print { display: none; } body { margin: 0; background: #fff; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
    <span style="font-size:12px;color:#52525b;">Tip: Click Print / Save as PDF to export a clean PDF copy.</span>
    <button onclick="window.print()" style="background:${p0};color:#fff;border:none;padding:9px 18px;border-radius:6px;font-weight:700;cursor:pointer;">Print / Save as PDF</button>
  </div>
  <div class="banner">
    <div>
      <div style="font-size:11px;letter-spacing:0.12em;color:${p2};opacity:0.8;font-weight:700;">OFFICIAL BRAND BOOK &amp; LAUNCH GUIDE</div>
      <h1 style="margin:6px 0 4px;font-size:32px;color:#fff;">${esc(brand)}</h1>
      <div style="color:${p2};">${esc(concept?.tagline || '')} Â· ${esc(mem.domains?.recommended || 'brand.in')}</div>
    </div>
    <div style="display:flex;gap:16px;align-items:center;">
      <svg viewBox="0 0 80 80" width="68" height="68" style="color:${p2}">${emblem}</svg>
      <svg viewBox="0 0 80 80" width="44" height="44" style="color:${p2}">${mono}</svg>
    </div>
  </div>

  <div class="card">
    <h3 style="margin-top:0;">1. Color System, Typography &amp; Voice</h3>
    <p><b>Fonts:</b> ${esc(mem.visual?.font_pairing || '')} Â· <b>Archetype:</b> ${esc(mem.visual?.mood || '')}</p>
    <p><b>Voice Traits:</b> ${(concept?.brand_voice_traits || ['Authentic', 'Distinctive', 'Clear']).map(esc).join(' Â· ')}</p>
    <div class="swatch-row">
      <div class="swatch"><div class="swatch-box" style="background:${p0}"></div><b>Primary</b><br/>${p0}</div>
      <div class="swatch"><div class="swatch-box" style="background:${p1}"></div><b>Ink</b><br/>${p1}</div>
      <div class="swatch"><div class="swatch-box" style="background:${p2}"></div><b>Surface</b><br/>${p2}</div>
    </div>
    <div class="asset-grid">
      <div class="asset-box"><svg viewBox="0 0 80 80" width="52" height="52" style="color:${p0}">${emblem}</svg><div style="font-size:11px;margin-top:6px;">Primary Emblem</div></div>
      <div class="asset-box"><svg viewBox="0 0 80 80" width="52" height="52" style="color:${p1}">${mono}</svg><div style="font-size:11px;margin-top:6px;">Favicon Monogram</div></div>
      <div class="asset-box"><svg viewBox="0 0 80 80" width="52" height="52" style="color:${p0}">${pattern || emblem}</svg><div style="font-size:11px;margin-top:6px;">Packaging Pattern</div></div>
    </div>
  </div>

  ${
    comp
      ? `<div class="card"><h3 style="margin-top:0;">2. India Trademark &amp; Compliance</h3>
    <p><b>Trademark Class:</b> ${esc(comp.trademark_class)} Â· <b>HSN Hint:</b> ${esc(comp.hsn_code_hint)}</p>
    <p><b>Required Registrations:</b> ${comp.mandatory_registrations.map(esc).join(', ')}</p></div>`
      : ''
  }

  <div class="card">
    <h3 style="margin-top:0;">3. B2B &amp; Retail Partner Sell Sheet</h3>
    <p><b>MRP Range:</b> ${esc(sell.mrp_range_inr)} Â· <b>Retailer Margin:</b> ${esc(sell.retailer_margin_pct)} Â· <b>MOQ:</b> ${sell.moq_units} units</p>
    <ul style="margin-bottom:0;">${sell.pitch_bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>

  <div class="card">
    <h3 style="margin-top:0;">4. 90-Day Execution Roadmap</h3>
    ${roadmap.map(m => `<p><b>${esc(m.window)} â€” ${esc(m.title)}</b><br/><i>KPI: ${esc(m.kpi)}</i></p>`).join('')}
  </div>
</body>
</html>`;
}

/**
 * INT-22 & INT-23: Downloadable Brand Asset & Packaging Label Kit
 */
export function buildBrandAndPackagingKit(mem: BranderMemory) {
  const brand = mem.visual?.brand_name || 'Brand';
  const concept = mem.visual?.logo_concepts?.[mem.visual?.chosen_concept || 0] || mem.visual?.logo_concepts?.[0];
  const p0 = mem.visual?.palette?.[0] || '#1C1A17';
  const p1 = mem.visual?.palette?.[1] || '#141413';
  const p2 = mem.visual?.palette?.[2] || '#FAF8F5';
  const domain = mem.domains?.recommended || 'brand.in';
  const emblem = concept?.custom_svg_elements || '';
  const mono = concept?.monogram_svg || emblem;
  const pattern = concept?.pattern_svg || '';

  return {
    brand_name: brand,
    primary_logo_svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="512" height="512" style="color:${p0}">${emblem}</svg>`,
    monogram_favicon_svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="256" height="256" style="color:${p0}">${mono}</svg>`,
    unboxing_pattern_svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="400" height="400" style="color:${p0}">${pattern}</svg>`,
    packaging_label_svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260">
  <rect width="420" height="260" rx="12" fill="${p2}" stroke="${p0}" stroke-width="4"/>
  <g transform="translate(24,24) scale(0.85)" style="color:${p0}">${emblem}</g>
  <text x="110" y="55" font-family="sans-serif" font-size="24" font-weight="800" fill="${p1}">${esc(brand)}</text>
  <text x="110" y="78" font-family="monospace" font-size="11" fill="${p0}">${esc(concept?.packaging_caption || 'SIGNATURE EDITION')}</text>
  <line x1="24" y1="115" x2="396" y2="115" stroke="${p0}" stroke-opacity="0.3"/>
  <text x="24" y="145" font-family="monospace" font-size="11" fill="${p1}">MRP: â‚¹________ (Incl. of all taxes)   NET QTY: ________</text>
  <text x="24" y="170" font-family="monospace" font-size="11" fill="${p1}">BATCH NO: ________   MFG / EXP: ________</text>
  <text x="24" y="205" font-family="sans-serif" font-size="11" fill="${p1}">Customer Care: care@${esc(domain)} Â· ${esc(domain)}</text>
</svg>`,
    unboxing_insert_card_svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">
  <rect width="400" height="240" rx="12" fill="${p1}"/>
  <text x="24" y="52" font-family="sans-serif" font-size="20" font-weight="800" fill="${p2}">Thank you for choosing ${esc(brand)}!</text>
  <text x="24" y="84" font-family="sans-serif" font-size="13" fill="${p2}">Scan or visit ${esc(domain)} for â‚¹100 OFF your next refill.</text>
  <rect x="24" y="112" width="90" height="90" rx="8" fill="${p2}"/>
  <text x="45" y="162" font-family="monospace" font-size="12" font-weight="700" fill="${p1}">QR CODE</text>
  <text x="134" y="146" font-family="monospace" font-size="11" fill="${p2}">CODE: WELCOME100</text>
  <text x="134" y="170" font-family="sans-serif" font-size="11" fill="${p2}">Tag us @${esc(brand.toLowerCase().replace(/[^a-z0-9]/g, ''))}</text>
</svg>`,
    social_specs: {
      instagram_avatar: '1080x1080px',
      linkedin_banner: '1584x396px',
      whatsapp_catalog_cover: '1200x628px',
    },
    website_llm_prompt: buildWebsiteLlmPrompt(mem),
  };
}

export function persistDeliverablesToDisk(mem: BranderMemory): void {
  try {
    const outDir = path.resolve(process.cwd(), 'output');
    const siteDir = path.join(outDir, 'site');
    fs.mkdirSync(siteDir, { recursive: true });
    fs.writeFileSync(path.join(siteDir, 'index.html'), generateLiveStorefrontHtml(mem), 'utf-8');
    fs.writeFileSync(path.join(outDir, 'shopify-products.csv'), exportShopifyProductsCSV(mem), 'utf-8');
    fs.writeFileSync(path.join(outDir, 'BrandBook.html'), generateBrandBookHtml(mem), 'utf-8');
  } catch {
    // Non-fatal
  }
}
