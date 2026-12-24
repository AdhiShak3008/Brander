import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { URL } from 'node:url';
import { applyConciergePatch, chatWithPhaseConcierge } from '../mastra/agents/concierge.js';
import { buildWebsiteLlmPrompt, getCachedWebsiteHtml } from '../mastra/agents/website.js';
import {
  buildBrandAndPackagingKit,
  exportShopifyProductsCSV,
  generateBrandBookHtml,
  generateLiveStorefrontHtml,
} from '../mastra/tools/deliverables.js';
import { mem0 } from '../mastra/memory/mem0.js';
import { branderWorkflow } from '../mastra/workflows/brander.js';
import {
  loginDemoEvaluator,
  loginUser,
  requestPasswordReset,
  resetPassword,
  signupUser,
  verifyAuthToken,
} from './auth.js';
import { renderAppHtml } from './ui.js';

const PORT = Number(process.env.PORT || 4173);

function readJsonBody(req: http.IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

async function startServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
      const pathname = reqUrl.pathname;

      if (pathname === '/api/auth/signup' && req.method === 'POST') {
        const body = await readJsonBody(req);
        try {
          const result = signupUser(body.name, body.email, body.password);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        } catch (err: any) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err?.message || 'Signup failed' }));
        }
        return;
      }

      if (pathname === '/api/auth/login' && req.method === 'POST') {
        const body = await readJsonBody(req);
        try {
          const result = loginUser(body.email, body.password);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        } catch (err: any) {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err?.message || 'Invalid credentials' }));
        }
        return;
      }

      if (pathname === '/api/auth/demo' && req.method === 'POST') {
        const result = loginDemoEvaluator();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
        return;
      }

      if (pathname === '/api/auth/forgot-password' && req.method === 'POST') {
        const body = await readJsonBody(req);
        try {
          const result = requestPasswordReset(body.email);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        } catch (err: any) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err?.message || 'Reset request failed' }));
        }
        return;
      }

      if (pathname === '/api/auth/reset-password' && req.method === 'POST') {
        const body = await readJsonBody(req);
        try {
          const result = resetPassword(body.email, body.code, body.newPassword);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        } catch (err: any) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err?.message || 'Password reset failed' }));
        }
        return;
      }

      if (pathname === '/api/auth/me' && req.method === 'GET') {
        const authHeader = req.headers.authorization || '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
        const user = verifyAuthToken(token);
        if (!user) {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Not authenticated' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ user }));
        return;
      }

      if (pathname === '/api/memory' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const memory = mem0.readSnapshot(ns);
        const compoundingVerification = mem0.verifyCompounding(ns);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory, compoundingVerification }));
        return;
      }

      if (pathname === '/api/workflow/intake' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.runStep1QuestionGeneration(
          ns,
          body.rawIdea || 'I want to build a consumer brand with exceptional quality.',
          true
        );
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname === '/api/workflow/phase1' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.runPhase1Discovery({
          namespace: ns,
          rawIdea: body.rawIdea || 'Consumer brand',
          clarifications: body.clarifications,
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname === '/api/workflow/regenerate-visual' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.regenerateVisualConceptsWithVibe(
          ns,
          body.customAdVibePrompt || 'Signature Quality & Authentic Craft',
          {
            critiqueNotes: body.critiqueNotes,
            lockPaletteFromIndex:
              typeof body.lockPaletteFromIndex === 'number' ? body.lockPaletteFromIndex : undefined,
            lockNameFromIndex:
              typeof body.lockNameFromIndex === 'number' ? body.lockNameFromIndex : undefined,
          }
        );
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname === '/api/workflow/custom-visual' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.addCustomVisualConcept(ns, {
          name: body.name || 'FounderBrand',
          tagline: body.tagline,
          mood: body.mood,
          symbolIdea: body.symbolIdea,
          palette: Array.isArray(body.palette) && body.palette.length === 3
            ? body.palette
            : ['#1C1A17', '#141413', '#FAF8F5'],
          fontPairing: body.fontPairing,
          adHook: body.adHook,
          packagingCaption: body.packagingCaption,
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname === '/api/workflow/phase2' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const result = await branderWorkflow.runPhase2Downstream({
          namespace: ns,
          chosenConceptIndex: body.chosenConceptIndex,
          customBrandName: body.customBrandName,
          customPrimaryHex: body.customPrimaryHex,
          customDomain: body.customDomain,
          isDirtyRerun: Boolean(body.isDirtyRerun),
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
        return;
      }

      if (pathname === '/api/concierge/chat' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const result = await chatWithPhaseConcierge({
          namespace: ns,
          phase: body.phase || 'gtm',
          userMessage: body.message || '',
          history: body.history || [],
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
        return;
      }

      if (pathname === '/api/concierge/apply' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const result = await applyConciergePatch({
          namespace: ns,
          phase: body.phase || 'gtm',
          proposedPatch: body.proposedPatch || {},
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
        return;
      }

      if (pathname === '/api/workflow/what-if' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.runWhatIfSimulation({
          namespace: ns,
          targetCities: body.targetCities,
          priceAndPayment: body.priceAndPayment,
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname === '/api/workflow/telemetry' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const ns = body.namespace || 'prod/active-brand-01';
        const memory = await branderWorkflow.ingestPostLaunchTelemetry({
          namespace: ns,
          winningCities: Array.isArray(body.winningCities) ? body.winningCities : [],
          winningHook: body.winningHook,
          avgRoas: body.avgRoas,
          avgCtrPct: body.avgCtrPct,
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ memory }));
        return;
      }

      if (pathname.startsWith('/api/assets/logos/') && req.method === 'GET') {
        const fileName = path.basename(pathname);
        const filePath = path.resolve(process.cwd(), 'output', 'logos', fileName);
        if (fs.existsSync(filePath)) {
          res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' });
          res.end(fs.readFileSync(filePath));
          return;
        }
        res.writeHead(404);
        res.end('Logo image not found');
        return;
      }

      if (pathname === '/preview' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        const html = getCachedWebsiteHtml(ns) || generateLiveStorefrontHtml(snap);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }

      if (pathname === '/api/download/website-prompt' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        res.writeHead(200, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Content-Disposition': 'attachment; filename="website-llm-prompt.txt"',
        });
        res.end(buildWebsiteLlmPrompt(snap));
        return;
      }

      if (pathname === '/api/download/shopify-csv' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="shopify-products.csv"',
        });
        res.end(exportShopifyProductsCSV(snap));
        return;
      }

      if (pathname === '/api/download/brand-book' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(generateBrandBookHtml(snap));
        return;
      }

      if (pathname === '/api/download/brand-kit' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': 'attachment; filename="brand-and-packaging-kit.json"',
        });
        res.end(JSON.stringify(buildBrandAndPackagingKit(snap), null, 2));
        return;
      }

      if (pathname === '/api/download/launch-bible' && req.method === 'GET') {
        const ns = reqUrl.searchParams.get('namespace') || 'prod/active-brand-01';
        const snap = mem0.readSnapshot(ns);
        const md = snap.bible?.markdown_document || '# Brand Launch Bible';
        res.writeHead(200, {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Content-Disposition': 'attachment; filename="LaunchBible.md"',
        });
        res.end(md);
        return;
      }

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(renderAppHtml());
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
    }
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 BRANDER STUDIO LIVE AT: http://localhost:${PORT}`);
  });
}

startServer();
