import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { createTool } from '../core.js';
import { callGroqJSON } from '../llm.js';
import {
  BrandResearchReport,
  IndiaGTMPlan,
  ShopifyPackage,
  ShopifyProduct,
  VisualMemory,
} from '../memory/schema.js';

export const generateShopifyAssets = createTool({
  id: 'generateShopifyAssets',
  description:
    'Generate a complete Shopify Dawn v15 theme configuration patch, 3 product catalog entries, homepage sections, and collections strictly compounded from Mem0 visual + research + gtm.',
  inputSchema: z.object({
    ideaRaw: z.string().optional(),
    visual: z.any(),
    research: z.any(),
    gtm: z.any(),
    domain: z.string().default('brand.in'),
    codEnabled: z.boolean().default(true),
    useLiveApi: z.boolean().default(true),
  }),
  execute: async ({ context }): Promise<ShopifyPackage> => {
    const visual = context.visual as VisualMemory;
    const research = context.research as BrandResearchReport;
    const gtm = context.gtm as IndiaGTMPlan;

    const primaryColor = visual.palette[0] || '#111110';
    const inkColor = visual.palette[1] || '#141413';
    const bgColor = visual.palette[2] || '#F9F8F5';
    const primaryKeywords = research.keywords.primary;
    const brandName = visual.brand_name;
    const selectedConcept = visual.logo_concepts[visual.chosen_concept] || visual.logo_concepts[0];

    let customCatalog = {
      hero_headline: selectedConcept?.sample_ad_hook || `The new standard in ${primaryKeywords[0] || 'quality'}.`,
      hero_subheadline: research.whitespace,
      cta_text: `Shop ${brandName} Now`,
      products: [
        {
          title: `${brandName} Signature Edition`,
          price_inr: 349,
          compare_at_price_inr: 499,
          badge: 'FLAGSHIP',
          summary: `Our core product engineered around ${primaryKeywords[0] || 'everyday excellence'}.`,
        },
        {
          title: `${brandName} Premium Curated Pack`,
          price_inr: 599,
          compare_at_price_inr: 799,
          badge: 'MOST POPULAR',
          summary: `Designed for connoisseurs of ${primaryKeywords[1] || primaryKeywords[0] || 'quality'}.`,
        },
        {
          title: `${brandName} Collector's Bundle`,
          price_inr: 999,
          compare_at_price_inr: 1399,
          badge: 'BEST VALUE',
          summary: `The ultimate full-experience package for customers in ${gtm.launch_cities[0] || 'India'}.`,
        },
      ],
      buyer_objections: [
        {
          objection: 'Will this actually work better than mass-market brands?',
          proof_answer: `Built directly to solve legacy gaps: ${research.whitespace}`,
        },
        {
          objection: 'Is payment & Cash on Delivery safe?',
          proof_answer: context.codEnabled
            ? '1-tap UPI (â‚¹50 instant prepaid discount) + verified COD across launch cities.'
            : 'Encrypted 1-tap UPI & card checkout with instant dispatch tracking.',
        },
        {
          objection: 'How fast will it arrive?',
          proof_answer: `Priority dispatch across ${gtm.launch_cities.slice(0, 2).join(' & ')} with live WhatsApp tracking.`,
        },
      ],
    };

    if (context.useLiveApi && context.ideaRaw) {
      const { data } = await callGroqJSON(
        `You are Agent 05 (Shopify Store & Product Architect) inside Brander.
Design the homepage hero copy, 3 hyper-specific product catalog items (including a margin-protecting Value Bundle as SKU 3), and 3 real buyer-objection killers for "${brandName}" matching Advertising Vibe ("${visual.ad_vibe_direction || selectedConcept?.ad_vibe_label}").
Return JSON matching:
{
  "hero_headline": "Compelling 6-12 word storefront hero headline matching the brand's ad vibe",
  "hero_subheadline": "1-2 sentence persuasive subheadline highlighting product quality & market whitespace",
  "cta_text": "Action button text with starting price in â‚¹",
  "products": [
    { "title": "Specific Product SKU 1 Name", "price_inr": 349, "compare_at_price_inr": 499, "badge": "FLAGSHIP", "summary": "1 sentence rich product description" },
    { "title": "Specific Product SKU 2 Name", "price_inr": 599, "compare_at_price_inr": 799, "badge": "POPULAR", "summary": "1 sentence rich product description" },
    { "title": "Specific Product SKU 3 Combo/Bundle Name", "price_inr": 999, "compare_at_price_inr": 1399, "badge": "BEST VALUE", "summary": "1 sentence rich product description" }
  ],
  "buyer_objections": [
    { "objection": "Specific buyer hesitation for this exact product", "proof_answer": "Concrete proof-backed answer" }
  ]
}`,
        `Founder Idea: "${context.ideaRaw}"
Brand Name: "${brandName}"
Advertising Vibe: "${visual.ad_vibe_direction || selectedConcept?.ad_vibe_label}"
Primary Keywords to weave in: ${primaryKeywords.join(', ')}
Launch Cities: ${gtm.launch_cities.join(', ')}`,
        customCatalog
      );

      if (data && Array.isArray(data.products) && data.products.length === 3) {
        customCatalog = {
          ...customCatalog,
          ...data,
          buyer_objections:
            Array.isArray(data.buyer_objections) && data.buyer_objections.length > 0
              ? data.buyer_objections
              : customCatalog.buyer_objections,
        };
      }
    }

    const heroPrice = customCatalog.products[0]?.price_inr || 349;
    const bundlePrice = customCatalog.products[2]?.price_inr || Math.max(heroPrice * 2, 799);
    const estShippingRto = context.codEnabled ? 115 : 80; // Courier + packaging + COD RTO buffer
    const estCogs = Math.round(heroPrice * 0.32);
    const grossMarginPct = Math.max(
      10,
      Math.round(((heroPrice - estCogs - estShippingRto) / heroPrice) * 100)
    );
    const unitEconomics = {
      hero_price_inr: heroPrice,
      est_shipping_rto_inr: estShippingRto,
      est_gross_margin_pct: grossMarginPct,
      recommended_bundle_aov_inr: bundlePrice,
      verdict:
        heroPrice < 450
          ? `Single-unit price (â‚¹${heroPrice}) leaves tight Meta CAC headroom (~${grossMarginPct}% post-shipping margin). Lead ads with the â‚¹${bundlePrice} bundle & offer â‚¹50 UPI prepaid discount.`
          : `Healthy D2C contribution margin (~${grossMarginPct}% post-shipping/RTO) at â‚¹${heroPrice}; protect margin with prepaid UPI incentives.`,
    };

    const objectionHtml = customCatalog.buyer_objections
      .map(o => `<li><strong>${o.objection}</strong> ${o.proof_answer}</li>`)
      .join('');

    const products: ShopifyProduct[] = customCatalog.products.map((item, idx) => {
      const handle = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return {
        id: `gid://shopify/Product/98012${idx + 1}`,
        title: item.title,
        handle,
        price_inr: item.price_inr,
        compare_at_price_inr: item.compare_at_price_inr,
        sku: `${brandName.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4)}-SKU-0${idx + 1}`,
        description_html: `<p><strong>${item.title}</strong> â€” ${item.summary}</p>${
          idx === 0 ? `<ul>${objectionHtml}</ul>` : ''
        }<p>Authentic quality crafted for discerning buyers across India. Backed by our 100% guarantee.</p>`,
        seo_keywords_used: [primaryKeywords[idx % primaryKeywords.length] || 'premium quality'],
        tags: [
          'd2c-launch',
          context.codEnabled ? 'cod-available' : 'prepaid-only',
          selectedConcept?.mood || 'signature',
        ],
        badge: item.badge,
      };
    });

    const themeSettingsDawnV15 = {
      name: 'Dawn',
      version: '15.0.0',
      current: {
        colors_solid_button_labels: '#FFFFFF',
        colors_accent_1: primaryColor,
        colors_accent_2: inkColor,
        colors_text: inkColor,
        colors_outline_button_labels: inkColor,
        colors_background_1: bgColor,
        colors_background_2: '#FFFFFF',
        type_header_font: selectedConcept?.font_pairing || 'Fraunces',
        type_body_font: 'Space Mono',
        badge_position: 'bottom-left',
        badge_corner_radius: 0,
      },
    };

    const ideaLower = (context.ideaRaw || '').toLowerCase();
    const sectionOrder = /hair|skin|serum|ayurved|wellness|supplement/i.test(ideaLower)
      ? ['hero_banner', 'ingredient_proof_bar', 'featured_collection', 'buyer_objection_faq', 'social_reviews']
      : /sock|shirt|apparel|fashion|streetwear|kurta/i.test(ideaLower)
      ? ['hero_banner', 'drop_countdown_bar', 'lookbook_grid', 'featured_collection', 'buyer_objection_faq']
      : ['hero_banner', 'featured_collection', 'value_bundle_upsell', 'buyer_objection_faq', 'express_delivery_trust'];

    const homepageSections = {
      layout_strategy: sectionOrder,
      announcement_bar: {
        enabled: true,
        text: `ðŸš€ ${brandName.toUpperCase()} IS NOW LIVE â€” INTRODUCTORY ORDERS SHIP FREE`,
        bg_color: primaryColor,
        text_color: '#FFFFFF',
      },
      hero_banner: {
        headline: customCatalog.hero_headline,
        subheadline: customCatalog.hero_subheadline,
        cta_primary_text: customCatalog.cta_text,
        cta_primary_link: `/products/${products[0].handle}`,
        background_style: 'retro_architectural_grid',
      },
      featured_collection: {
        title: `Curated ${brandName} Lineup`,
        collection_id: 'coll-launch-01',
        products_to_show: 3,
      },
    };

    const collections = [
      {
        title: `${brandName} Signature Series`,
        handle: 'signature-series',
        description: `Curated ${brandName} collection featuring our core product lineup.`,
        product_handles: products.map(p => p.handle),
      },
    ];

    const outDir = path.resolve(process.cwd(), 'shopify');
    try {
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }
      fs.writeFileSync(
        path.join(outDir, 'theme-settings.json'),
        JSON.stringify(themeSettingsDawnV15, null, 2)
      );
      fs.writeFileSync(path.join(outDir, 'products.json'), JSON.stringify(products, null, 2));
      fs.writeFileSync(
        path.join(outDir, 'homepage-sections.json'),
        JSON.stringify(homepageSections, null, 2)
      );
      fs.writeFileSync(path.join(outDir, 'collections.json'), JSON.stringify(collections, null, 2));
    } catch {
      // Non-fatal if local disk write fails
    }

    return {
      theme_settings: themeSettingsDawnV15,
      products,
      homepage_sections: homepageSections,
      collections,
      compounding_proof: {
        inherited_palette: visual.palette,
        inherited_brand_name: brandName,
        inherited_keywords: primaryKeywords,
      },
      unit_economics: unitEconomics,
      buyer_objections: customCatalog.buyer_objections,
    };
  },
});
