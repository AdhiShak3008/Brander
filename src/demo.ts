import { mem0 } from '../mastra/memory/mem0.js';
import { openClawWorkflow } from '../mastra/workflows/openclaw.js';

const NAMESPACE = 'prod/sockzy-qcomm-01';

async function runDemo() {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║  OPENCLAW (BRANDER) — 8-AGENT MASTRA WORKFLOW & MEM0 ENGINE          ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝\n');

  mem0.resetNamespace(NAMESPACE);
  console.log(`[BOOT] Initial Mem0 State for namespace "${NAMESPACE}":`);
  console.log(JSON.stringify(mem0.readSnapshot(NAMESPACE), null, 2));
  console.log('\n────────────────────────────────────────────────────────────────────────');

  const founderPrompt = 'I want to sell custom socks delivered in 10 minutes — like Zepto but for socks.';
  console.log(`👤 Founder → Orchestrator: "${founderPrompt}"\n`);

  console.log('🤖 [Agent 00 — Orchestrator] Batched Upfront Clarification Exchange:');
  console.log('   Q1: Target India Rollout Cities?      → Bengaluru → Mumbai → Pune → Hyderabad');
  console.log('   Q2: Price & Payment Architecture?     → ₹299–₹499 · 3 SKUs · COD + 1-Tap UPI');
  console.log('   Q3: Visual Direction & Domain Style?  → Bold & Electric (#FF4F00) · English .in');
  console.log('   Q4: 30-Day Ad Pacing & GEO Scope?     → Start ₹500/day → ₹2,000/day · EN + Hindi GEO\n');

  console.log('⚡ [Mastra DAG] Launching Phase 1: Parallel (01 Research || 03 Domain) + 02 Visual...');
  const afterPhase1 = await openClawWorkflow.runPhase1Discovery({
    namespace: NAMESPACE,
    rawIdea: founderPrompt,
    clarifications: {
      target_cities: 'Bengaluru → Mumbai → Pune → Hyderabad',
      price_and_payment: '₹299 to ₹499 · Cash on Delivery + UPI',
      visual_style_and_naming: 'Bold & Energetic · Modern English (.in)',
      ad_budget_and_geo_lang: 'Start small at ₹500/day · English + Hindi Search',
    },
  });

  console.log(
    `   ✓ [01 Research + 03 Domain] Parallel Wall Time: ${afterPhase1.dag_telemetry?.parallel_research_domain_wall_ms}ms (Saved ${afterPhase1.dag_telemetry?.latency_saved_pct}% vs sequential)`
  );
  console.log(`   ✎ Mem0 write: research.competitors (${afterPhase1.research?.competitors.length} mapped) · TAM: ${afterPhase1.research?.market_size_inr}`);
  console.log(`   ✎ Mem0 write: domains.recommended = "${afterPhase1.domains?.recommended}" (₹${afterPhase1.domains?.top5[0]?.price_inr_yr}/yr)`);
  console.log('   ⏸ [02 Visual — Nanobanana 2] 3 Concepts Generated (Sockzy, Pairly, Feetsy) — User locks Concept A: "Sockzy" (#FF4F00)\n');

  console.log('⚡ [Mastra DAG] Launching Phase 2: 04 GTM → Parallel (05 Shopify || 06 Ads || 07 SEO/GEO) → 08 Report...');
  const { memory, compoundingVerification } = await openClawWorkflow.runPhase2Downstream({
    namespace: NAMESPACE,
    chosenConceptIndex: 0,
  });

  console.log(`   ✓ [04 India GTM] Cities: ${memory.gtm?.launch_cities.join(' → ')} | 10 Reel Hooks & WhatsApp Flow written`);
  console.log(`   ✓ [05 Shopify] Emitted /shopify/theme-settings.json (color: ${memory.shopify?.compounding_proof.inherited_palette[0]}) + 3 SKUs`);
  console.log(`   ✓ [06 Perf Ads] 3 Meta Creatives + 2 Google Campaigns + 30-Day Pacing (₹500/d → ₹2,000/d)`);
  console.log(`   ✓ [07 SEO/GEO] ${memory.seo?.geo_faqs.length} AI-Search Citation FAQ pages with JSON-LD schema written`);
  console.log(`   ✓ [08 Launch Report] Synthesized /output/LaunchBible.md & LaunchBible.json\n`);

  console.log('────────────────────────────────────────────────────────────────────────');
  console.log('🔍 FORMAL MEMORY COMPOUNDING VERIFICATION:');
  for (const check of compoundingVerification.checks) {
    console.log(`   ${check.passed ? '✅ PASS' : '❌ FAIL'} | ${check.name}: ${check.detail}`);
  }

  console.log('\n────────────────────────────────────────────────────────────────────────');
  console.log(`📜 FINAL MEM0 AUDIT LOG (${memory.audit_log.length} operations recorded):`);
  for (const entry of memory.audit_log) {
    console.log(
      `   [${entry.agent.padEnd(15)}] ${entry.action.padEnd(24)} | read=[${entry.keys_read.join(',')}] write=[${entry.keys_written.join(',')}]`
    );
  }

  console.log('\n────────────────────────────────────────────────────────────────────────');
  console.log('📘 FINAL BRAND LAUNCH BIBLE PREVIEW (/output/LaunchBible.md):\n');
  console.log(memory.bible?.markdown_document.slice(0, 1500) + '\n...\n[Full file saved to /output/LaunchBible.md]');
}

runDemo().catch(err => {
  console.error('Demo failed:', err);
  process.exit(1);
});

