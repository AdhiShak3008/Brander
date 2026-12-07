import { mem0 } from '../mastra/memory/mem0.js';
import { branderWorkflow } from '../mastra/workflows/brander.js';

const NAMESPACE = 'prod/sockzy-qcomm-01';

async function runDemo() {
  console.log('â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—');
  console.log('â•‘  BRANDER â€” MULTI-AGENT MASTRA WORKFLOW & MEM0 ENGINE                  â•‘');
  console.log('â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•\n');

  mem0.resetNamespace(NAMESPACE);
  console.log(`[BOOT] Initial Mem0 State for namespace "${NAMESPACE}":`);
  console.log(JSON.stringify(mem0.readSnapshot(NAMESPACE), null, 2));
  console.log('\nâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€');

  const founderPrompt = 'I want to sell custom socks delivered in 10 minutes â€” like Zepto but for socks.';
  console.log(`ðŸ‘¤ Founder â†’ Orchestrator: "${founderPrompt}"\n`);

  console.log('ðŸ¤– [Agent 00 â€” Orchestrator] Batched Upfront Clarification Exchange:');
  console.log('   Q1: Target India Rollout Cities?      â†’ Bengaluru â†’ Mumbai â†’ Pune â†’ Hyderabad');
  console.log('   Q2: Price & Payment Architecture?     â†’ â‚¹299â€“â‚¹499 Â· 3 SKUs Â· COD + 1-Tap UPI');
  console.log('   Q3: Visual Direction & Domain Style?  â†’ Bold & Electric (#FF4F00) Â· English .in');
  console.log('   Q4: 30-Day Ad Pacing & GEO Scope?     â†’ Start â‚¹500/day â†’ â‚¹2,000/day Â· EN + Hindi GEO\n');

  console.log('âš¡ [Mastra DAG] Launching Phase 1: Parallel (01 Research || 03 Domain) + 02 Visual...');
  const afterPhase1 = await branderWorkflow.runPhase1Discovery({
    namespace: NAMESPACE,
    rawIdea: founderPrompt,
    clarifications: {
      target_cities: 'Bengaluru â†’ Mumbai â†’ Pune â†’ Hyderabad',
      price_and_payment: 'â‚¹299 to â‚¹499 Â· Cash on Delivery + UPI',
      visual_style_and_naming: 'Bold & Energetic Â· Modern English (.in)',
      ad_budget_and_geo_lang: 'Start small at â‚¹500/day Â· English + Hindi Search',
    },
  });

  console.log(
    `   âœ“ [01 Research + 03 Domain] Parallel Wall Time: ${afterPhase1.dag_telemetry?.parallel_research_domain_wall_ms}ms (Saved ${afterPhase1.dag_telemetry?.latency_saved_pct}% vs sequential)`
  );
  console.log(`   âœŽ Mem0 write: research.competitors (${afterPhase1.research?.competitors.length} mapped) Â· TAM: ${afterPhase1.research?.market_size_inr}`);
  console.log(`   âœŽ Mem0 write: domains.recommended = "${afterPhase1.domains?.recommended}" (â‚¹${afterPhase1.domains?.top5[0]?.price_inr_yr}/yr)`);
  console.log('   â¸ [02 Visual â€” Nanobanana 2] 3 Concepts Generated (Sockzy, Pairly, Feetsy) â€” User locks Concept A: "Sockzy" (#FF4F00)\n');

  console.log('âš¡ [Mastra DAG] Launching Phase 2: 04 GTM â†’ Parallel (05 Shopify || 06 Ads || 07 SEO/GEO) â†’ 08 Report...');
  const { memory, compoundingVerification } = await branderWorkflow.runPhase2Downstream({
    namespace: NAMESPACE,
    chosenConceptIndex: 0,
  });

  console.log(`   âœ“ [04 India GTM] Cities: ${memory.gtm?.launch_cities.join(' â†’ ')} | 10 Reel Hooks & WhatsApp Flow written`);
  console.log(`   âœ“ [05 Shopify] Emitted /shopify/theme-settings.json (color: ${memory.shopify?.compounding_proof.inherited_palette[0]}) + 3 SKUs`);
  console.log(`   âœ“ [06 Perf Ads] 3 Meta Creatives + 2 Google Campaigns + 30-Day Pacing (â‚¹500/d â†’ â‚¹2,000/d)`);
  console.log(`   âœ“ [07 SEO/GEO] ${memory.seo?.geo_faqs.length} AI-Search Citation FAQ pages with JSON-LD schema written`);
  console.log(`   âœ“ [08 Launch Report] Synthesized /output/LaunchBible.md & LaunchBible.json\n`);

  console.log('â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€');
  console.log('ðŸ” FORMAL MEMORY COMPOUNDING VERIFICATION:');
  for (const check of compoundingVerification.checks) {
    console.log(`   ${check.passed ? 'âœ… PASS' : 'âŒ FAIL'} | ${check.name}: ${check.detail}`);
  }

  console.log('\nâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€');
  console.log(`ðŸ“œ FINAL MEM0 AUDIT LOG (${memory.audit_log.length} operations recorded):`);
  for (const entry of memory.audit_log) {
    console.log(
      `   [${entry.agent.padEnd(15)}] ${entry.action.padEnd(24)} | read=[${entry.keys_read.join(',')}] write=[${entry.keys_written.join(',')}]`
    );
  }

  console.log('\nâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€');
  console.log('ðŸ“˜ FINAL BRAND LAUNCH BIBLE PREVIEW (/output/LaunchBible.md):\n');
  console.log(memory.bible?.markdown_document.slice(0, 1500) + '\n...\n[Full file saved to /output/LaunchBible.md]');
}

runDemo().catch(err => {
  console.error('Demo failed:', err);
  process.exit(1);
});

