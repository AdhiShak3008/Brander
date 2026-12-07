import assert from 'node:assert/strict';
import { mem0 } from '../mastra/memory/mem0.js';
import { branderWorkflow } from '../mastra/workflows/brander.js';

async function verifyAll() {
  console.log('ðŸ§ª Running Brander Memory Compounding & Multi-Brand Isolation Suite...\n');

  const ns1 = 'test/sockzy-brand-01';
  const ns2 = 'test/kaapi-brand-02';

  mem0.resetNamespace(ns1);
  mem0.resetNamespace(ns2);

  // 1. Run Sockzy in Namespace 1
  const run1 = await branderWorkflow.runFullPipeline({
    namespace: ns1,
    rawIdea: 'I want to sell custom socks delivered in 10 minutes â€” like Zepto but for socks.',
    chosenConceptIndex: 0,
  });

  assert.equal(run1.compoundingVerification.passed, true, 'Namespace 1 compounding checks must pass');
  assert.ok(run1.memory.visual?.brand_name && run1.memory.visual.brand_name.length > 0);
  assert.equal(
    run1.memory.shopify?.theme_settings.current.colors_accent_1,
    run1.memory.visual?.palette[0]
  );

  // 2. Run Filter Kaapi in Namespace 2 (Verify zero cross-brand memory bleed)
  const run2 = await branderWorkflow.runFullPipeline({
    namespace: ns2,
    rawIdea: 'I want to sell South Indian filter kaapi concentrate cubes that dissolve in 5 seconds.',
    chosenConceptIndex: 1,
  });

  assert.equal(run2.compoundingVerification.passed, true, 'Namespace 2 compounding checks must pass');
  assert.ok(run2.memory.visual?.brand_name && run2.memory.visual.brand_name.length > 0);
  assert.equal(
    run2.memory.shopify?.theme_settings.current.colors_accent_1,
    run2.memory.visual?.palette[0]
  );
  assert.notEqual(
    mem0.readSnapshot(ns1).visual?.brand_name,
    mem0.readSnapshot(ns2).visual?.brand_name,
    'Namespaces must remain strictly isolated'
  );

  // 3. Test Dirty-Node Re-entrancy (Change Concept & Custom Color in Namespace 1 without losing Research)
  const researchAuditCountBefore = mem0
    .readSnapshot(ns1)
    .audit_log.filter(e => e.agent === '01_research' && e.action.startsWith('WRITE')).length;

  const rerun = await branderWorkflow.runPhase2Downstream({
    namespace: ns1,
    chosenConceptIndex: 1,
    customBrandName: 'VeloKnit',
    customPrimaryHex: '#0047AB',
    customDomain: 'veloknit.in',
    isDirtyRerun: true,
  });

  const researchAuditCountAfter = mem0
    .readSnapshot(ns1)
    .audit_log.filter(e => e.agent === '01_research' && e.action.startsWith('WRITE')).length;

  assert.equal(
    researchAuditCountAfter,
    researchAuditCountBefore,
    'Dirty-node re-entrancy must reuse cached 01_research without re-executing'
  );
  assert.equal(rerun.memory.visual?.brand_name, 'VeloKnit');
  assert.equal(rerun.memory.shopify?.theme_settings.current.colors_accent_1, '#0047AB');
  assert.equal(rerun.compoundingVerification.passed, true);

  console.log('âœ… All assertions passed:');
  console.log('   1. Visual â†’ Shopify Dawn Palette Compounding verified');
  console.log('   2. Research â†’ Shopify Keyword Compounding verified');
  console.log('   3. Multi-brand Namespace Isolation verified (ns1 !== ns2)');
  console.log('   4. Dirty-Node Re-entrancy verified (01_research cached, downstream updated to #0047AB)');
}

verifyAll().catch(err => {
  console.error('âŒ Verification failed:', err);
  process.exit(1);
});

