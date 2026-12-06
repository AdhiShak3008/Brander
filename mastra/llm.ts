import dns from 'node:dns/promises';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

// Auto-load .env on import
(function loadDotEnv() {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx > 0) {
          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    }
  } catch {
    // Ignore env read errors
  }
})();

export function getApiConfig() {
  return {
    groqKey: process.env.GROQ_API_KEY || process.env.LLM_API_KEY || '',
    groqModel: process.env.GROQ_MODEL || process.env.LLM_MODEL || 'openai/gpt-oss-120b',
    geminiKey: process.env.GEMINI_API_KEY || process.env.NANOBANANA_API_KEY || '',
    tavilyKey: process.env.TAVILY_API_KEY || '',
    googleCx: process.env.GOOGLE_SEARCH_CX || '',
    googleKey: process.env.GOOGLE_SEARCH_API_KEY || '',
  };
}

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function sleep(ms: number) {
  return new Promise(r => setTimeout(r, ms));
}

function tryParseJSON(s: string): unknown {
  const cleaned = s.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // Salvage a JSON object/array embedded in prose (from Travelism groq.ts)
    const m = cleaned.match(/[\[{][\s\S]*[\]}]/);
    if (m) {
      try {
        return JSON.parse(m[0]);
      } catch {
        return undefined;
      }
    }
    return undefined;
  }
}

export interface SearchSnippet {
  title: string;
  url: string;
  content: string;
  engine: 'duckduckgo-free' | 'google-cse' | 'tavily' | 'wikipedia-free';
}

/**
 * Tier 1 (Zero-Cost): DuckDuckGo HTML Search (adapted from Travelism/src/lib/server/freeSearch.ts)
 */
export async function duckduckgoTextSearch(
  query: string,
  limit = 6,
  signal?: AbortSignal
): Promise<SearchSnippet[]> {
  try {
    const u = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
    const res = await fetch(u, {
      headers: {
        'User-Agent': UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        Referer: 'https://duckduckgo.com/',
      },
      signal,
    });

    if (!res.ok) return [];
    const html = await res.text();
    const results: SearchSnippet[] = [];

    // Parse .result blocks without requiring external DOM libs
    const blocks = html.split(/class="result\s+results_links/i).slice(1);
    for (const block of blocks) {
      if (results.length >= limit) break;

      const titleMatch = block.match(/class="result__a"[^>]*>([\s\S]*?)<\/a>/i);
      const hrefMatch = block.match(/class="result__a"[^>]*href="([^"]+)"/i);
      const snippetMatch = block.match(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>|class="result__snippet"[^>]*>([\s\S]*?)<\/div>/i);

      const stripTags = (str: string) =>
        str
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim();

      const title = titleMatch ? stripTags(titleMatch[1]) : '';
      let rawHref = hrefMatch ? hrefMatch[1] : '';
      const snippet = snippetMatch ? stripTags(snippetMatch[1] || snippetMatch[2] || '') : '';

      if (rawHref.includes('uddg=')) {
        const match = rawHref.match(/uddg=([^&]+)/);
        if (match) {
          try {
            rawHref = decodeURIComponent(match[1]);
          } catch {
            // keep raw
          }
        }
      }

      if (rawHref && rawHref.startsWith('http') && !rawHref.includes('duckduckgo.com')) {
        results.push({
          title: title || rawHref,
          url: rawHref,
          content: snippet.slice(0, 400),
          engine: 'duckduckgo-free',
        });
      }
    }

    return results;
  } catch {
    return [];
  }
}

/**
 * Tier 2: Google Custom Search JSON API (from Travelism .env.local GOOGLE_SEARCH_CX + KEY)
 */
export async function googleCustomSearch(
  query: string,
  limit = 5,
  signal?: AbortSignal
): Promise<SearchSnippet[]> {
  const { googleCx, googleKey } = getApiConfig();
  if (!googleCx || !googleKey) return [];

  try {
    const u = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(
      googleKey
    )}&cx=${encodeURIComponent(googleCx)}&q=${encodeURIComponent(query)}&num=${Math.min(limit, 10)}`;
    const res = await fetch(u, { signal });
    if (!res.ok) return [];
    const data: any = await res.json();
    if (!Array.isArray(data?.items)) return [];
    return data.items.slice(0, limit).map((item: any) => ({
      title: String(item.title || ''),
      url: String(item.link || ''),
      content: String(item.snippet || '').slice(0, 400),
      engine: 'google-cse' as const,
    }));
  } catch {
    return [];
  }
}

/**
 * Tier 3: Tavily AI Search with Bearer auth & retries (from Travelism/src/lib/server/tavily.ts)
 */
export async function tavilyFallbackSearch(
  query: string,
  limit = 5,
  signal?: AbortSignal
): Promise<SearchSnippet[]> {
  const { tavilyKey } = getApiConfig();
  if (!tavilyKey) return [];

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch('https://api.tavily.com/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tavilyKey}`,
        },
        body: JSON.stringify({
          query,
          max_results: limit,
          search_depth: 'basic',
          include_answer: false,
        }),
        signal,
      });

      if (res.status === 429 || res.status >= 500) {
        await sleep(500 * 2 ** attempt);
        continue;
      }
      if (!res.ok) return [];

      const data: any = await res.json();
      return (data.results ?? []).slice(0, limit).map((r: any) => ({
        title: String(r.title || ''),
        url: String(r.url || ''),
        content: String(r.content || '').slice(0, 400),
        engine: 'tavily' as const,
      }));
    } catch {
      await sleep(300);
    }
  }
  return [];
}

/**
 * Tier 4 (Zero-Cost Fallback): Wikipedia OpenSearch API
 */
export async function wikipediaFallbackSearch(
  query: string,
  limit = 4,
  signal?: AbortSignal
): Promise<SearchSnippet[]> {
  try {
    const u = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      query
    )}&utf8=&format=json&srlimit=${limit}`;
    const res = await fetch(u, { headers: { 'User-Agent': UA }, signal });
    if (!res.ok) return [];
    const data: any = await res.json();
    const list = data?.query?.search ?? [];
    return list.map((item: any) => ({
      title: String(item.title || ''),
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(String(item.title || '').replace(/\s+/g, '_'))}`,
      content: String(item.snippet || '').replace(/<[^>]+>/g, ''),
      engine: 'wikipedia-free' as const,
    }));
  } catch {
    return [];
  }
}

/**
 * Multi-Engine Free-First Search Dispatcher (Travelism pattern):
 * 1. DuckDuckGo HTML Search (Zero cost — primary!)
 * 2. Google Custom Search CX (if DDG < 3 results)
 * 3. Tavily API (only if free engines return < 3 results, saving Tavily quota)
 * 4. Wikipedia API (final zero-cost safety net)
 */
export async function multiEngineWebSearch(
  query: string,
  limit = 6,
  timeoutMs = 8000
): Promise<{ results: SearchSnippet[]; primaryEngineUsed: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    // 1. Try DuckDuckGo free HTML search first (zero cost)
    const ddg = await duckduckgoTextSearch(query, limit, controller.signal);
    if (ddg.length >= Math.min(3, limit)) {
      clearTimeout(timer);
      return { results: ddg.slice(0, limit), primaryEngineUsed: 'duckduckgo-free' };
    }

    // 2. Try Google Custom Search CX
    const gcse = await googleCustomSearch(query, limit, controller.signal);
    if (gcse.length >= 2) {
      clearTimeout(timer);
      return { results: [...ddg, ...gcse].slice(0, limit), primaryEngineUsed: 'google-cse' };
    }

    // 3. Fallback to Tavily only when needed
    const tav = await tavilyFallbackSearch(query, limit, controller.signal);
    if (tav.length > 0) {
      clearTimeout(timer);
      return { results: [...ddg, ...tav].slice(0, limit), primaryEngineUsed: 'tavily' };
    }

    // 4. Final zero-cost fallback: Wikipedia
    const wiki = await wikipediaFallbackSearch(query, limit, controller.signal);
    clearTimeout(timer);
    return {
      results: [...ddg, ...wiki].slice(0, limit),
      primaryEngineUsed: wiki.length > 0 ? 'wikipedia-free' : 'local-cache',
    };
  } catch {
    clearTimeout(timer);
    return { results: [], primaryEngineUsed: 'local-cache' };
  }
}

/**
 * Groq Chat JSON Client with Travelism's json_validate_failed recovery,
 * regex JSON salvage, bounded exponential backoff, and optional Zod self-repair.
 */
export async function callGroqJSON<T>(
  systemPrompt: string,
  userPrompt: string,
  fallback: T,
  schema?: z.ZodType<T>,
  timeoutMs = 14000
): Promise<{ data: T; live: boolean; model: string }> {
  const { groqKey, groqModel } = getApiConfig();
  if (!groqKey) {
    return { data: fallback, live: false, model: 'fallback-local' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const body: Record<string, unknown> = {
    model: groqModel,
    temperature: 0.3,
    max_completion_tokens: 4096,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: `${systemPrompt}\n\nIMPORTANT: Return ONLY a valid JSON object.`,
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ],
  };

  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      if (res.status === 429 || res.status >= 500) {
        await sleep(Math.min(3000, 400 * 2 ** attempt));
        continue;
      }

      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        // Travelism recovery: if json_validate_failed on strict mode, drop response_format and salvage JSON
        if (res.status === 400 && txt.includes('json_validate_failed') && body.response_format) {
          delete body.response_format;
          body.max_completion_tokens = 6000;
          continue;
        }
        break;
      }

      const payload: any = await res.json();
      const rawContent = payload?.choices?.[0]?.message?.content;
      if (!rawContent) break;

      const parsed = tryParseJSON(rawContent);
      if (parsed !== undefined) {
        if (schema) {
          const check = schema.safeParse(parsed);
          if (check.success) {
            clearTimeout(timer);
            return { data: check.data, live: true, model: groqModel };
          }
        } else {
          clearTimeout(timer);
          return { data: parsed as T, live: true, model: groqModel };
        }
      }
    }

    clearTimeout(timer);
    return { data: fallback, live: false, model: groqModel };
  } catch {
    clearTimeout(timer);
    return { data: fallback, live: false, model: groqModel };
  }
}

export async function checkDomainLiveDNS(domain: string): Promise<boolean> {
  try {
    await dns.resolveAny(domain);
    return false;
  } catch (err: any) {
    if (err?.code === 'ENOTFOUND' || err?.code === 'ENODATA' || err?.code === 'ESERVFAIL') {
      return true;
    }
    return true;
  }
}

/**
 * Real Nano Banana (Gemini Image Generation) API + Free Zero-Key Fallback:
 * 1. Uses official Gemini Image Gen when GEMINI_API_KEY / NANOBANANA_API_KEY is set.
 * 2. Falls back to Pollinations free image endpoint (zero API key required) and saves PNG locally.
 */
export async function generateNanoBananaImage(
  prompt: string,
  fileSlug: string
): Promise<string | null> {
  const { geminiKey } = getApiConfig();
  const safeSlug = fileSlug.toLowerCase().replace(/[^a-z0-9-_]+/g, '-').replace(/(^-|-$)/g, '') || 'logo';
  const logosDir = path.resolve(process.cwd(), 'output', 'logos');

  // Tier 1: Official Gemini / Nano Banana API
  if (geminiKey && !geminiKey.includes('your_')) {
    const models = ['gemini-2.5-flash-image', 'gemini-2.0-flash-exp-image-generation'];
    for (const model of models) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 35_000);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseModalities: ['IMAGE'] },
          }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) continue;

        const payload: any = await res.json();
        const parts = payload?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p: any) => p?.inlineData?.data);
        if (!imgPart?.inlineData?.data) continue;

        fs.mkdirSync(logosDir, { recursive: true });
        const filename = `${safeSlug}-${Date.now().toString(36)}.png`;
        fs.writeFileSync(path.join(logosDir, filename), Buffer.from(imgPart.inlineData.data, 'base64'));
        return `/api/assets/logos/${filename}`;
      } catch {
        // Try next model
      }
    }
  }

  // Tier 2: Free Zero-Key Image Fallback (Pollinations)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30_000);
    const seed = Math.floor(Math.random() * 100000);
    const freeUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=512&height=512&nologo=true&seed=${seed}`;
    const res = await fetch(freeUrl, {
      headers: { 'User-Agent': UA },
      signal: controller.signal,
    });
    clearTimeout(timer);
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.startsWith('image/')) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 1000) {
        fs.mkdirSync(logosDir, { recursive: true });
        const filename = `${safeSlug}-${Date.now().toString(36)}.png`;
        fs.writeFileSync(path.join(logosDir, filename), buf);
        return `/api/assets/logos/${filename}`;
      }
    }
  } catch {
    // Fall back to SVG emblem if network is offline
  }

  return null;
}
