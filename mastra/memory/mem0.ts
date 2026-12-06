import fs from 'node:fs';
import path from 'node:path';
import {
  OpenClawMemory,
  OpenClawMemorySchema,
  BrandResearchReportSchema,
  VisualMemorySchema,
  DomainsMemorySchema,
  IndiaGTMPlanSchema,
  ShopifyPackageSchema,
  AdsStrategySchema,
  SEOGEOPlanSchema,
  LaunchBibleSchema,
  ClarificationsSchema,
} from './schema.js';

const STORE_FILE = path.resolve(process.cwd(), '.mem0-store.json');
const PROFILE_FILE = path.resolve(process.cwd(), '.mem0-user-profile.json');

export interface GlobalFounderProfile {
  liked_palettes: string[][];
  liked_fonts: string[];
  taste_signals: string[];
  past_categories: string[];
  rejected_names: string[];
  updated_at: string;
}

export type MemoryKey =
  | 'idea'
  | 'clarifications'
  | 'research'
  | 'visual'
  | 'domains'
  | 'gtm'
  | 'shopify'
  | 'ads'
  | 'seo'
  | 'bible';

const INITIAL_STATUSES: Record<string, 'IDLE' | 'RUNNING' | 'AWAITING_HITL' | 'COMPLETED' | 'FAILED'> = {
  '00_orchestrator': 'IDLE',
  '01_research': 'IDLE',
  '02_visual': 'IDLE',
  '03_domain': 'IDLE',
  '04_gtm': 'IDLE',
  '05_shopify': 'IDLE',
  '06_ads': 'IDLE',
  '07_seo_geo': 'IDLE',
  '08_report': 'IDLE',
};

export class Mem0Store {
  private namespaces: Map<string, OpenClawMemory> = new Map();
  private userProfile: GlobalFounderProfile = {
    liked_palettes: [],
    liked_fonts: [],
    taste_signals: [],
    past_categories: [],
    rejected_names: [],
    updated_at: new Date().toISOString(),
  };

  constructor() {
    this.loadFromDisk();
    this.loadUserProfile();
  }

  private loadUserProfile(): void {
    try {
      if (fs.existsSync(PROFILE_FILE)) {
        const raw = JSON.parse(fs.readFileSync(PROFILE_FILE, 'utf-8'));
        this.userProfile = { ...this.userProfile, ...raw };
      }
    } catch {
      // Ignore corrupt profile cache
    }
  }

  public getUserProfile(): GlobalFounderProfile {
    return this.userProfile;
  }

  public updateUserProfile(patch: Partial<GlobalFounderProfile>): GlobalFounderProfile {
    const dedupe = (arr: string[]) => Array.from(new Set(arr)).slice(-12);
    if (patch.liked_palettes?.length) {
      this.userProfile.liked_palettes = [...this.userProfile.liked_palettes, ...patch.liked_palettes].slice(-6);
    }
    if (patch.liked_fonts?.length) {
      this.userProfile.liked_fonts = dedupe([...this.userProfile.liked_fonts, ...patch.liked_fonts]);
    }
    if (patch.taste_signals?.length) {
      this.userProfile.taste_signals = dedupe([...this.userProfile.taste_signals, ...patch.taste_signals]);
    }
    if (patch.past_categories?.length) {
      this.userProfile.past_categories = dedupe([...this.userProfile.past_categories, ...patch.past_categories]);
    }
    if (patch.rejected_names?.length) {
      this.userProfile.rejected_names = dedupe([...this.userProfile.rejected_names, ...patch.rejected_names]);
    }
    this.userProfile.updated_at = new Date().toISOString();
    try {
      fs.writeFileSync(PROFILE_FILE, JSON.stringify(this.userProfile, null, 2), 'utf-8');
    } catch {
      // Non-fatal
    }
    return this.userProfile;
  }

  private loadFromDisk(): void {
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8'));
        for (const [ns, data] of Object.entries(raw)) {
          this.namespaces.set(ns, data as OpenClawMemory);
        }
      }
    } catch {
      // Ignore corrupt disk cache on boot
    }
  }

  private persistToDisk(): void {
    try {
      const obj: Record<string, OpenClawMemory> = {};
      for (const [ns, val] of this.namespaces.entries()) {
        obj[ns] = val;
      }
      fs.writeFileSync(STORE_FILE, JSON.stringify(obj, null, 2), 'utf-8');
    } catch {
      // Non-fatal in read-only environments
    }
  }

  public ensureNamespace(namespace: string): OpenClawMemory {
    if (!this.namespaces.has(namespace)) {
      const fresh: OpenClawMemory = {
        namespace,
        audit_log: [],
        dag_telemetry: {
          dirty_re_runs: 0,
          agent_statuses: { ...INITIAL_STATUSES },
        },
      };
      this.namespaces.set(namespace, fresh);
      this.persistToDisk();
    }
    return this.namespaces.get(namespace)!;
  }

  public listNamespaces(): string[] {
    return Array.from(this.namespaces.keys());
  }

  public resetNamespace(namespace: string): OpenClawMemory {
    const fresh: OpenClawMemory = {
      namespace,
      audit_log: [],
      dag_telemetry: {
        dirty_re_runs: 0,
        agent_statuses: { ...INITIAL_STATUSES },
      },
    };
    this.namespaces.set(namespace, fresh);
    this.persistToDisk();
    return fresh;
  }

  public setAgentStatus(
    namespace: string,
    agentId: string,
    status: 'IDLE' | 'RUNNING' | 'AWAITING_HITL' | 'COMPLETED' | 'FAILED'
  ): void {
    const mem = this.ensureNamespace(namespace);
    if (!mem.dag_telemetry) {
      mem.dag_telemetry = { dirty_re_runs: 0, agent_statuses: { ...INITIAL_STATUSES } };
    }
    mem.dag_telemetry.agent_statuses[agentId] = status;
    this.persistToDisk();
  }

  public read<K extends MemoryKey>(
    namespace: string,
    key: K,
    readerAgent: string = 'system'
  ): OpenClawMemory[K] {
    const mem = this.ensureNamespace(namespace);
    mem.audit_log.push({
      agent: readerAgent,
      action: `READ mem0.${key}`,
      timestamp: new Date().toISOString(),
      keys_read: [key],
      keys_written: [],
    });
    this.persistToDisk();
    return mem[key];
  }

  public readSnapshot(namespace: string): OpenClawMemory {
    return this.ensureNamespace(namespace);
  }

  public write<K extends MemoryKey>(
    namespace: string,
    key: K,
    value: NonNullable<OpenClawMemory[K]>,
    writerAgent: string,
    keysReadBeforeWrite: string[] = [],
    durationMs?: number
  ): void {
    const mem = this.ensureNamespace(namespace);

    // Runtime Zod boundary contract validation
    switch (key) {
      case 'clarifications':
        ClarificationsSchema.parse(value);
        break;
      case 'research':
        BrandResearchReportSchema.parse(value);
        break;
      case 'visual':
        VisualMemorySchema.parse(value);
        break;
      case 'domains':
        DomainsMemorySchema.parse(value);
        break;
      case 'gtm':
        IndiaGTMPlanSchema.parse(value);
        break;
      case 'shopify':
        ShopifyPackageSchema.parse(value);
        break;
      case 'ads':
        AdsStrategySchema.parse(value);
        break;
      case 'seo':
        SEOGEOPlanSchema.parse(value);
        break;
      case 'bible':
        LaunchBibleSchema.parse(value);
        break;
    }

    (mem as any)[key] = value;
    mem.audit_log.push({
      agent: writerAgent,
      action: `WRITE mem0.${key}`,
      timestamp: new Date().toISOString(),
      keys_read: keysReadBeforeWrite,
      keys_written: [key],
      duration_ms: durationMs,
    });

    OpenClawMemorySchema.parse(mem);
    this.persistToDisk();
  }

  /**
   * Formal Memory Compounding Verification:
   * Verifies that downstream agents provably consumed upstream Mem0 state.
   */
  public verifyCompounding(namespace: string): {
    passed: boolean;
    checks: { name: string; passed: boolean; detail: string }[];
  } {
    const mem = this.ensureNamespace(namespace);
    const checks: { name: string; passed: boolean; detail: string }[] = [];

    if (!mem.visual || !mem.research || !mem.shopify || !mem.ads || !mem.seo) {
      return {
        passed: false,
        checks: [
          {
            name: 'Full Pipeline State Populated',
            passed: false,
            detail: 'Not all required Mem0 keys (visual, research, shopify, ads, seo) have been written yet.',
          },
        ],
      };
    }

    // Check 1: Shopify theme colors strictly match mem0.visual.palette
    const primaryHex = mem.visual.palette[0];
    const shopifyAccentHex = mem.shopify.theme_settings?.current?.colors_accent_1;
    const paletteMatch = primaryHex === shopifyAccentHex;
    checks.push({
      name: 'Visual → Shopify Palette Compounding',
      passed: paletteMatch,
      detail: `mem0.visual.palette[0] (${primaryHex}) === shopify.theme_settings.colors_accent_1 (${shopifyAccentHex})`,
    });

    // Check 2: Shopify product descriptions include primary keywords from mem0.research.keywords
    const primaryKeyword = mem.research.keywords.primary[0]?.toLowerCase() || '';
    const usedInProducts = mem.shopify.products.some(
      p =>
        p.description_html.toLowerCase().includes(primaryKeyword) ||
        p.seo_keywords_used.map(k => k.toLowerCase()).includes(primaryKeyword)
    );
    checks.push({
      name: 'Research → Shopify Keyword Compounding',
      passed: usedInProducts,
      detail: `Primary keyword "${mem.research.keywords.primary[0]}" injected into Shopify catalog descriptions`,
    });

    // Check 3: Ads Agent inherited brand_name and GTM launch_cities without re-prompting
    const brandInAds = mem.ads.meta_ads.some(
      ad =>
        ad.body.toLowerCase().includes(mem.visual!.brand_name.toLowerCase()) ||
        ad.hook.toLowerCase().includes(mem.visual!.brand_name.toLowerCase())
    );
    const citiesInAds =
      mem.gtm &&
      mem.ads.meta_ads[0]?.audience.cities.some(c => mem.gtm!.launch_cities.includes(c));
    checks.push({
      name: 'Visual + GTM → Performance Ads Compounding',
      passed: Boolean(brandInAds && citiesInAds),
      detail: `Ads inherited brand "${mem.visual.brand_name}" and GTM cities [${mem.gtm?.launch_cities.join(', ')}]`,
    });

    // Check 4: SEO/GEO Agent cites recommended domain from Domain Agent
    const domainInGeo = mem.seo.geo_faqs.some(f =>
      f.answer_citation_block.toLowerCase().includes((mem.domains?.recommended || '').toLowerCase())
    );
    checks.push({
      name: 'Domain + Research → GEO Citation Compounding',
      passed: domainInGeo,
      detail: `GEO FAQ citation blocks reference verified domain "${mem.domains?.recommended}"`,
    });

    return {
      passed: checks.every(c => c.passed),
      checks,
    };
  }
}

export const mem0 = new Mem0Store();

