export function renderAppHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BRANDER (Brander) // Launch Your Brand with 8 AI Specialists</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root, [data-theme="light"] {
      --bg-canvas: #F9F8F5;
      --bg-card: #FFFFFF;
      --bg-subtle: #F1EFEA;
      --bg-muted: #E6E3DC;
      --ink: #141413;
      --ink-secondary: #4E4D49;
      --ink-muted: #7C7A74;
      --border-hairline: #D8D5CC;
      --border-strong: #141413;
      --shadow-color: #141413;
      --dot-color: #D2CEC4;
      --accent-orange: #FF4F00;
      --accent-orange-soft: #FFF1EB;
      --cockpit-red: #DC2626;
      --cockpit-red-soft: #FEF2F2;
      --cockpit-amber: #D97706;
      --cockpit-amber-soft: #FFFBEB;
      --cockpit-green: #15803D;
      --cockpit-green-soft: #DCFCE7;
    }

    [data-theme="dark"] {
      --bg-canvas: #111110;
      --bg-card: #1A1A18;
      --bg-subtle: #242421;
      --bg-muted: #2E2E2A;
      --ink: #F5F3EE;
      --ink-secondary: #B8B5AD;
      --ink-muted: #85827A;
      --border-hairline: #33332F;
      --border-strong: #F5F3EE;
      --shadow-color: #000000;
      --dot-color: #2A2A26;
      --accent-orange: #FF5E1A;
      --accent-orange-soft: #2D1810;
      --cockpit-red: #EF4444;
      --cockpit-red-soft: #2D1212;
      --cockpit-amber: #F59E0B;
      --cockpit-amber-soft: #2B2111;
      --cockpit-green: #22C55E;
      --cockpit-green-soft: #11281B;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      background-color: var(--bg-canvas);
      color: var(--ink);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      font-size: 13px;
      line-height: 1.5;
      transition: background-color 0.22s ease, color 0.22s ease;
    }

    .font-mono-tech {
      font-family: "JetBrains Mono", "Space Mono", monospace;
      font-variant-numeric: tabular-nums;
    }

    .font-editorial {
      font-family: "Instrument Serif", "Fraunces", Georgia, serif;
    }

    .font-fraunces { font-family: "Fraunces", Georgia, serif; }
    .font-syne { font-family: "Syne", sans-serif; }
    .font-jakarta { font-family: "Plus Jakarta Sans", sans-serif; }

    .surface-card {
      background-color: var(--bg-card);
      border: 1px solid var(--border-hairline);
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .surface-subtle {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
    }

    .retro-box {
      background-color: var(--bg-card);
      border: 1.5px solid var(--border-strong);
      box-shadow: 5px 5px 0px var(--shadow-color);
      transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .retro-box-lg {
      background-color: var(--bg-canvas);
      border: 1.5px solid var(--border-strong);
      box-shadow: 7px 7px 0px var(--shadow-color);
    }

    .btn-cockpit {
      border: 1.5px solid var(--border-strong);
      box-shadow: 3px 3px 0px var(--shadow-color);
      transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.15s ease;
      cursor: pointer;
      text-decoration: none;
    }
    .btn-cockpit:hover {
      transform: translate(-1px, -1px);
      box-shadow: 4px 4px 0px var(--shadow-color);
    }
    .btn-cockpit:active {
      transform: translate(2px, 2px);
      box-shadow: 0px 0px 0px var(--shadow-color);
    }

    .btn-primary-ink {
      background-color: var(--ink);
      color: var(--bg-canvas);
    }

    .bg-dot-matrix {
      background-image: radial-gradient(var(--dot-color) 1.25px, transparent 1.25px);
      background-size: 18px 18px;
    }

    @keyframes slideUpFade {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-stage {
      animation: slideUpFade 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes cockpitAlarm {
      0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.55); }
      50% { box-shadow: 0 0 0 6px rgba(220, 38, 38, 0); }
    }
    .cockpit-alert-flash {
      animation: cockpitAlarm 1.5s infinite;
    }

    .step-nav-link {
      text-decoration: none;
      color: var(--ink);
    }
    .step-nav-link.active {
      background-color: var(--ink);
      color: var(--bg-canvas);
      font-weight: 700;
    }

    .pill-choice.selected {
      background-color: var(--ink);
      color: var(--bg-canvas);
      border-color: var(--border-strong);
      font-weight: 600;
    }

    .concept-card {
      border: 1.5px solid var(--border-hairline);
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .concept-card:hover {
      transform: translateY(-2px);
      border-color: var(--border-strong);
    }
    .concept-card.selected {
      border: 2px solid var(--ink);
      box-shadow: 6px 6px 0px var(--ink);
      transform: translateY(-3px);
    }

    .glossary-term {
      border-bottom: 1.5px dashed var(--accent-orange);
      cursor: help;
      text-decoration: none;
      color: inherit;
    }
    .glossary-term:hover {
      background-color: var(--accent-orange-soft);
    }

    .route-link {
      text-decoration: none;
      color: inherit;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- TOP COCKPIT MASTER BAR -->
  <header class="h-14 px-4 flex items-center justify-between sticky top-0 z-40 shrink-0" style="background-color: var(--bg-canvas); border-bottom: 1.5px solid var(--border-strong);">
    <div class="flex items-center gap-3">
      <a href="/login" onclick="return navTo(event, '/login')" class="route-link flex items-center gap-2 group">
        <div class="w-6 h-6 flex items-center justify-center font-mono-tech font-black text-xs btn-primary-ink">B</div>
        <div>
          <span class="font-bold tracking-tight text-sm">BRANDER</span>
          <span class="hidden sm:inline-block text-xs font-mono-tech ml-1 px-1.5 py-0.5 surface-subtle">Brander Mastra</span>
        </div>
      </a>

      <div class="h-5 w-[1px]" style="background-color: var(--border-hairline);"></div>

      <!-- Dynamic Active Brand Display -->
      <div class="flex items-center gap-1.5 text-xs">
        <span class="font-mono-tech" style="color: var(--ink-muted);">ACTIVE BRAND:</span>
        <div id="activeBrandBadge" class="surface-card px-2.5 py-1 text-xs font-bold font-mono-tech max-w-[240px] truncate">
          ✨ <span class="dyn-brand-name">Awaiting Idea</span>
        </div>
      </div>
    </div>

    <!-- Real <a href="..."> Step Links -->
    <nav class="flex items-center gap-1 p-1 surface-subtle">
      <a href="/login" onclick="return navTo(event, '/login')" id="navStage0" class="step-nav-link px-2.5 py-1 text-xs font-mono-tech transition">
        00. Welcome & Login
      </a>
      <a href="/idea" onclick="return navTo(event, '/idea')" id="navStage1" class="step-nav-link px-2.5 py-1 text-xs font-mono-tech transition">
        01. Your Idea
      </a>
      <a href="/questions" onclick="return navTo(event, '/questions')" id="navStage2" class="step-nav-link px-2.5 py-1 text-xs font-mono-tech transition">
        02. 4 Quick Questions
      </a>
      <a href="/logo-picker" onclick="return navTo(event, '/logo-picker')" id="navStage3" class="step-nav-link px-2.5 py-1 text-xs font-mono-tech transition flex items-center gap-1.5">
        <span class="w-2 h-2 rounded-full bg-[#DC2626] inline-block"></span>
        <span>03. Logo & Ad Vibe Studio</span>
      </a>
      <a href="/brand-kit/master-plan" onclick="return navTo(event, '/brand-kit/master-plan')" id="navStage4" class="step-nav-link px-2.5 py-1 text-xs font-mono-tech transition">
        04. Your Ready Brand Kit
      </a>
    </nav>

    <div class="flex items-center gap-2">
      <a href="/logo-picker" onclick="return handleMasterLightClick(event)" id="cockpitMasterLight" class="route-link px-2.5 py-1 text-xs font-mono-tech font-bold flex items-center gap-1.5 cursor-pointer border" style="background-color: var(--cockpit-green-soft); color: var(--cockpit-green); border-color: var(--cockpit-green);">
        <span class="w-2 h-2 rounded-full bg-current"></span>
        <span id="cockpitText">READY TO START</span>
      </a>

      <a href="/glossary" onclick="return navTo(event, '/glossary')" class="btn-cockpit px-2.5 py-1 text-xs font-mono-tech font-semibold flex items-center gap-1" style="background-color: var(--accent-orange-soft); color: var(--accent-orange);">
        <span>📖 Simple Guide</span>
      </a>

      <button onclick="toggleConciergeDrawer()" id="conciergeFab" class="btn-cockpit btn-primary-ink px-2.5 py-1 text-xs font-mono-tech font-bold">
        💬 Concierge
      </button>

      <button onclick="toggleTheme()" id="themeToggleBtn" class="btn-cockpit surface-card px-2.5 py-1 text-xs font-mono-tech font-semibold">
        🌙 Dark
      </button>

      <div id="authUserPill" class="hidden items-center gap-1.5 px-2.5 py-1 surface-card text-xs font-mono-tech">
        <span id="authUserLabel" class="font-bold" style="color: var(--ink);"></span>
        <button onclick="handleLogout()" class="underline text-[11px]" style="color: var(--accent-orange);">Logout</button>
      </div>
    </div>
  </header>

  <!-- ===================================================================== -->
  <!-- ROUTE /login : STAGE 00 — ANIMATED LOGIN & 5-SECOND EXPLAINER         -->
  <!-- ===================================================================== -->
  <main id="stage0" class="flex-1 bg-dot-matrix p-6 md:p-10 flex items-center justify-center">
    <div class="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-stage">
      <div class="lg:col-span-7 space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 retro-box text-xs font-mono-tech font-bold">
          <span class="w-2 h-2 rounded-full bg-[#FF4F00]"></span>
          <span>NO CODING · NO MARKETING JARGON · 1 SENTENCE TO LAUNCH</span>
        </div>

        <h1 class="font-editorial text-5xl md:text-6xl leading-[1.05] tracking-tight">
          Got a product idea?<br/>
          <span style="color: var(--accent-orange);">8 AI Specialists build your entire brand & shop.</span>
        </h1>

        <p class="text-base" style="color: var(--ink-secondary);">
          Normally, starting a brand means hiring a market researcher, a logo designer, a website coder, and an ad agency. With <strong>Brander</strong>, you type your idea in plain English—and <strong>8 AI Specialists</strong> build everything while sharing notes in <a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">Shared Team Memory (Mem0)</a>.
        </p>

        <div class="retro-box p-5 space-y-4">
          <div class="flex items-center justify-between">
            <span class="font-mono-tech text-xs font-bold">⚡ CLICK ANY SPECIALIST BELOW (OR RIGHT-CLICK → OPEN IN NEW WINDOW):</span>
            <button onclick="runMiniDemoAnimation()" class="btn-cockpit px-2.5 py-1 text-xs font-mono-tech font-bold" style="background-color: var(--accent-orange); color: #FFF;">
              ▶ Replay Animation
            </button>
          </div>

          <div id="loginWorkerGrid" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <a href="/brand-kit/market-domains" onclick="return navTo(event, '/brand-kit/market-domains')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">01. Market Scout</div>
              <div class="font-semibold mt-0.5">Checks Competitors</div>
              <div style="color: var(--ink-muted);">Finds best selling price</div>
            </a>
            <a href="/brand-kit/market-domains" onclick="return navTo(event, '/brand-kit/market-domains')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">02. Name Finder</div>
              <div class="font-semibold mt-0.5">Finds Website .in/.com</div>
              <div style="color: var(--ink-muted);">Checks RDAP availability</div>
            </a>
            <a href="/logo-picker" onclick="return navTo(event, '/logo-picker')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">03. Logo & Vibe Artist</div>
              <div class="font-semibold mt-0.5">Vector Logos + Ad Vibe</div>
              <div style="color: var(--ink-muted);">Tailored to your mood</div>
            </a>
            <a href="/brand-kit/reels-ads" onclick="return navTo(event, '/brand-kit/reels-ads')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">04. City Planner</div>
              <div class="font-semibold mt-0.5">WhatsApp & Reels Plan</div>
              <div style="color: var(--ink-muted);">Which cities to launch first</div>
            </a>
            <a href="/brand-kit/online-store" onclick="return navTo(event, '/brand-kit/online-store')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">05. Store Builder</div>
              <div class="font-semibold mt-0.5">Builds Online Shop</div>
              <div style="color: var(--ink-muted);">Ready for UPI & Cash</div>
            </a>
            <a href="/brand-kit/reels-ads" onclick="return navTo(event, '/brand-kit/reels-ads')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">06. Ad Manager</div>
              <div class="font-semibold mt-0.5">Instagram & Google Ads</div>
              <div style="color: var(--ink-muted);">Starts at ₹500/day budget</div>
            </a>
            <a href="/brand-kit/ai-search" onclick="return navTo(event, '/brand-kit/ai-search')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">07. Search Booster</div>
              <div class="font-semibold mt-0.5">Google & ChatGPT Rank</div>
              <div style="color: var(--ink-muted);">So buyers find you first</div>
            </a>
            <a href="/brand-kit/master-plan" onclick="return navTo(event, '/brand-kit/master-plan')" class="worker-card route-link surface-card p-2.5 block hover:border-[#FF4F00]">
              <div class="font-mono-tech font-bold text-[#FF4F00]">08. Boss Playbook</div>
              <div class="font-semibold mt-0.5">90-Day Step-by-Step</div>
              <div style="color: var(--ink-muted);">Download & launch today</div>
            </a>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5">
        <div class="retro-box-lg p-6 space-y-4">
          <div class="flex items-center justify-between pb-3" style="border-bottom: 1px solid var(--border-hairline);">
            <div>
              <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">FOUNDER COCKPIT PASS</div>
              <h2 class="font-editorial text-2xl mt-0.5">Sign in to your workshop</h2>
            </div>
            <div class="w-9 h-9 flex items-center justify-center font-mono-tech font-bold text-base btn-primary-ink">→</div>
          </div>

          <!-- Auth Mode Tabs -->
          <div class="grid grid-cols-3 gap-1.5 p-1 surface-subtle">
            <button onclick="switchAuthTab('signin')" id="authTabSignin" class="btn-cockpit py-1.5 font-mono-tech text-xs font-bold btn-primary-ink">
              Sign In
            </button>
            <button onclick="switchAuthTab('signup')" id="authTabSignup" class="btn-cockpit py-1.5 font-mono-tech text-xs font-bold surface-card">
              Sign Up
            </button>
            <button onclick="switchAuthTab('forgot')" id="authTabForgot" class="btn-cockpit py-1.5 font-mono-tech text-xs font-bold surface-card">
              Forgot
            </button>
          </div>

          <div id="authFeedbackBox" class="hidden p-2.5 text-xs font-mono-tech" style="border: 1px solid var(--accent-orange); background-color: var(--accent-orange-soft); color: var(--ink);"></div>

          <!-- SIGN IN PANEL -->
          <form id="authPanelSignin" onsubmit="return handleSignIn(event)" class="space-y-3">
            <div>
              <label class="block font-mono-tech text-xs font-bold mb-1">EMAIL</label>
              <input id="signinEmailInput" type="email" required placeholder="founder@company.com" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
            </div>
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="font-mono-tech text-xs font-bold">PASSWORD</label>
                <button type="button" onclick="switchAuthTab('forgot')" class="font-mono-tech text-[11px] underline" style="color: var(--accent-orange);">
                  Forgot password?
                </button>
              </div>
              <input id="signinPasswordInput" type="password" required placeholder="••••••••" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
            </div>
            <button type="submit" id="btnSignIn" class="w-full py-3 btn-cockpit font-mono-tech text-xs font-bold tracking-wide" style="background-color: var(--accent-orange); color: #FFFFFF;">
              SIGN IN & ENTER WORKSHOP →
            </button>
          </form>

          <!-- SIGN UP PANEL -->
          <form id="authPanelSignup" onsubmit="return handleSignUp(event)" class="hidden space-y-3">
            <div>
              <label class="block font-mono-tech text-xs font-bold mb-1">FULL NAME</label>
              <input id="founderNameInput" type="text" required placeholder="Adhi Shakthi" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
            </div>
            <div>
              <label class="block font-mono-tech text-xs font-bold mb-1">EMAIL</label>
              <input id="signupEmailInput" type="email" required placeholder="founder@company.com" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
            </div>
            <div>
              <label class="block font-mono-tech text-xs font-bold mb-1">PASSWORD (MIN 6 CHARS)</label>
              <input id="signupPasswordInput" type="password" required minlength="6" placeholder="Create a password" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
            </div>
            <button type="submit" id="btnSignUp" class="w-full py-3 btn-cockpit font-mono-tech text-xs font-bold tracking-wide" style="background-color: var(--accent-orange); color: #FFFFFF;">
              CREATE ACCOUNT & START STEP 1 →
            </button>
          </form>

          <!-- FORGOT PASSWORD PANEL -->
          <div id="authPanelForgot" class="hidden space-y-3">
            <form onsubmit="return handleForgotRequest(event)" class="space-y-2.5">
              <div>
                <label class="block font-mono-tech text-xs font-bold mb-1">ACCOUNT EMAIL</label>
                <input id="forgotEmailInput" type="email" required placeholder="founder@company.com" class="w-full px-3 py-2 surface-card font-medium text-sm focus:outline-none" />
              </div>
              <button type="submit" class="w-full py-2.5 btn-cockpit surface-card font-mono-tech text-xs font-bold">
                1. SEND RESET CODE
              </button>
            </form>
            <form onsubmit="return handleResetPassword(event)" class="space-y-2.5 pt-2" style="border-top: 1px dashed var(--border-hairline);">
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block font-mono-tech text-[11px] font-bold mb-1">RESET CODE</label>
                  <input id="resetCodeInput" type="text" required placeholder="6-digit code" class="w-full px-3 py-2 surface-card font-mono-tech text-xs focus:outline-none" />
                </div>
                <div>
                  <label class="block font-mono-tech text-[11px] font-bold mb-1">NEW PASSWORD</label>
                  <input id="resetPasswordInput" type="password" required minlength="6" placeholder="New password" class="w-full px-3 py-2 surface-card text-xs focus:outline-none" />
                </div>
              </div>
              <button type="submit" class="w-full py-2.5 btn-cockpit font-mono-tech text-xs font-bold" style="background-color: var(--accent-orange); color: #FFFFFF;">
                2. RESET PASSWORD & SIGN IN →
              </button>
            </form>
          </div>

          <!-- DISPLAY STYLE -->
          <div>
            <label class="block font-mono-tech text-xs font-bold mb-1">DISPLAY STYLE</label>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="setExplainMode('simple')" id="modeSimpleBtn" class="btn-cockpit p-2 text-left btn-primary-ink">
                <div class="font-mono-tech text-xs font-bold">🟢 Simple Mode</div>
                <div class="text-[11px] opacity-80 mt-0.5">Plain everyday English</div>
              </button>
              <button type="button" onclick="setExplainMode('pro')" id="modeProBtn" class="btn-cockpit p-2 text-left surface-card">
                <div class="font-mono-tech text-xs font-bold">⚙️ Engineer Mode</div>
                <div class="text-[11px] opacity-80 mt-0.5">Show Mastra & Mem0 JSON</div>
              </button>
            </div>
          </div>

          <!-- DEMO ACCOUNT FOR EVALUATORS -->
          <div class="p-3 surface-subtle space-y-2" style="border: 1px dashed var(--border-strong);">
            <div class="flex items-center justify-between">
              <span class="font-mono-tech text-[11px] font-bold" style="color: var(--cockpit-green);">EVALUATOR DEMO ACCESS</span>
              <span class="font-mono-tech text-[10px]" style="color: var(--ink-muted);">evaluator@brander.ai / BranderDemo2026!</span>
            </div>
            <button type="button" onclick="handleDemoLogin()" id="btnDemoLogin" class="w-full py-2.5 btn-cockpit btn-primary-ink font-mono-tech text-xs font-bold">
              ⚡ 1-CLICK DEMO LOGIN (EVALUATOR) →
            </button>
          </div>

          <div class="pt-2 flex items-center justify-between text-xs font-mono-tech" style="border-top: 1px solid var(--border-hairline); color: var(--ink-muted);">
            <span>Want to inspect the finished brand kit right away?</span>
            <a href="/brand-kit/master-plan" onclick="return navTo(event, '/brand-kit/master-plan')" class="underline font-bold" style="color: var(--ink);">
              Open Finished Kit →
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- ===================================================================== -->
  <!-- ROUTE /idea : STAGE 01 — YOUR BUSINESS IDEA                           -->
  <!-- ===================================================================== -->
  <main id="stage1" class="hidden flex-1 flex flex-col justify-center bg-dot-matrix p-6 md:p-10">
    <div class="max-w-3xl w-full mx-auto retro-box-lg p-8 animate-stage">
      <div class="flex items-center justify-between pb-4 mb-6" style="border-bottom: 1px solid var(--border-hairline);">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 font-mono-tech text-xs font-bold" style="background-color: var(--accent-orange); color: #FFF;">STEP 1 OF 4</span>
          <span class="font-mono-tech text-xs font-bold">TELL US WHAT YOU WANT TO SELL</span>
        </div>
        <span class="font-mono-tech text-xs" style="color: var(--ink-muted);">ROUTE: /idea</span>
      </div>

      <h1 class="font-editorial text-4xl mb-2">
        What are you planning to sell, and what makes it special?
      </h1>
      <p class="text-sm mb-6" style="color: var(--ink-secondary);">
        Write it in plain words just like you would explain it to a customer. Our <strong>Head Coordinator AI</strong> (<a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">Orchestrator</a>) will craft 4 tailored questions specifically for your product & advertising vibe.
      </p>

      <div class="surface-card p-4 mb-5" style="border: 1.5px solid var(--border-strong);">
        <label class="block font-mono-tech text-xs font-bold mb-2" style="color: var(--accent-orange);">
          ✍️ DESCRIBE YOUR PRODUCT OR SERVICE IN YOUR OWN WORDS:
        </label>
        <textarea id="founderPromptInput" rows="3" placeholder="e.g. Describe what you make, the key ingredients or materials, who it is for, and why customers will love it..." class="w-full text-base font-semibold bg-transparent focus:outline-none resize-none"></textarea>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-3 mt-3" style="border-top: 1px solid var(--border-hairline);">
          <div class="text-xs font-mono-tech" style="color: var(--ink-muted);">
            ⚡ No pre-sets. Mastra Orchestrator + Nanobanana 2 will build everything from scratch.
          </div>

          <a href="/questions" onclick="return submitIdeaAndGenerateQuestions(event)" id="btnStep1Next" class="btn-cockpit btn-primary-ink px-5 py-2.5 font-mono-tech text-xs font-bold">
            ANALYZE PRODUCT & TAILOR 4 SCOPING QUESTIONS →
          </a>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div class="p-3 surface-card flex items-start gap-2.5">
          <span class="text-base">🎨</span>
          <div>
            <div class="font-bold">Ad Vibe & Packaging Studio</div>
            <div style="color: var(--ink-muted);">Generates custom vector emblems, ad hooks & color stories for your exact niche.</div>
          </div>
        </div>
        <div class="p-3 surface-card flex items-start gap-2.5">
          <span class="text-base">🧠</span>
          <div>
            <div class="font-bold"><a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">Shared Memory (Mem0)</a></div>
            <div style="color: var(--ink-muted);">All 8 specialists share one notebook so you never repeat yourself.</div>
          </div>
        </div>
        <div class="p-3 surface-card flex items-start gap-2.5">
          <span class="text-base">⚡</span>
          <div>
            <div class="font-bold"><a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">Parallel Speed (Mastra DAG)</a></div>
            <div style="color: var(--ink-muted);">Market check & Website name finder run at the same time.</div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- ===================================================================== -->
  <!-- ROUTE /questions : STAGE 02 — 4 DYNAMICALLY TAILORED QUESTIONS        -->
  <!-- ===================================================================== -->
  <main id="stage2" class="hidden flex-1 flex flex-col justify-center bg-dot-matrix p-6 md:p-10">
    <div class="max-w-4xl w-full mx-auto retro-box-lg overflow-hidden animate-stage">
      <div class="px-6 py-4 flex items-center justify-between" style="background-color: var(--cockpit-amber); color: #FFFFFF;">
        <div class="flex items-center gap-2.5">
          <span class="px-2 py-0.5 bg-black text-white font-mono-tech text-xs font-bold">🔔 COCKPIT ACTION NEEDED</span>
          <span class="font-mono-tech text-xs font-bold">STEP 2 OF 4 // LOCK YOUR STRATEGY & ADVERTISING VIBE</span>
        </div>
        <span class="font-mono-tech text-xs">Tailored dynamically to your product idea</span>
      </div>

      <div class="p-6 space-y-5">
        <div class="p-3.5 surface-card flex items-center justify-between gap-4">
          <div>
            <div class="font-mono-tech text-xs" style="color: var(--ink-muted);">YOUR PRODUCT THESIS IN MEM0:</div>
            <div id="stage2IdeaEcho" class="text-sm font-bold mt-0.5"></div>
          </div>
          <a href="/idea" onclick="return navTo(event, '/idea')" class="btn-cockpit surface-subtle px-2.5 py-1 font-mono-tech text-xs shrink-0">
            ✎ Edit Idea
          </a>
        </div>

        <!-- Dynamic 2x2 Grid of Questions (Populated from mem0.idea.dynamic_questions) -->
        <div id="dynamicQuestionsGrid" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>

        <div class="flex items-center justify-between pt-4" style="border-top: 1px solid var(--border-hairline);">
          <a href="/idea" onclick="return navTo(event, '/idea')" class="btn-cockpit surface-card px-4 py-2 font-mono-tech text-xs">
            ← Back to Idea
          </a>
          <a href="/logo-picker" onclick="return submitQuestionsAndGoToLogoPicker(event)" id="btnRunPhase1" class="btn-cockpit px-6 py-3 font-mono-tech text-xs font-bold" style="background-color: var(--accent-orange); color: #FFF;">
            SAVE VIBE & LAUNCH PARALLEL AI SPECIALISTS →
          </a>
        </div>
      </div>
    </div>
  </main>

  <!-- ===================================================================== -->
  <!-- ROUTES /logo-picker AND /brand-kit/* : 3-PANE COCKPIT STUDIO          -->
  <!-- ===================================================================== -->
  <div id="studioContainer" class="hidden flex-1 grid grid-cols-12 min-h-0">

    <!-- LEFT PANE: 8 SPECIALISTS PROGRESS -->
    <aside class="col-span-12 lg:col-span-3 p-4 pt-5 flex flex-col justify-between overflow-y-auto" style="border-right: 1.5px solid var(--border-strong); background-color: var(--bg-canvas);">
      <div>
        <div class="flex items-center justify-between pb-3 mb-3" style="border-bottom: 1px solid var(--border-hairline);">
          <div>
            <div class="font-mono-tech text-xs font-bold">8 AI SPECIALISTS PROGRESS</div>
            <div class="text-xs" style="color: var(--ink-muted);">Left-click or Right-click → New Window</div>
          </div>
          <a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term font-mono-tech text-xs px-1.5 py-0.5 surface-subtle">DAG ?</a>
        </div>

        <a href="/questions" onclick="return navTo(event, '/questions')" class="route-link p-2.5 surface-card mb-2 flex items-center justify-between block hover:border-[#FF4F00]">
          <div>
            <div class="font-mono-tech text-xs font-bold">00. Head Coordinator</div>
            <div class="text-xs" style="color: var(--ink-muted);">Strategy & Ad Vibe locked</div>
          </div>
          <span class="px-2 py-0.5 text-xs font-mono-tech font-bold" style="background-color: var(--cockpit-green-soft); color: var(--cockpit-green);">DONE</span>
        </a>

        <div class="text-center font-mono-tech text-xs py-1" style="color: var(--accent-orange);">
          ⚡ PARALLEL EXECUTION (<span id="leftParallelSaved">-41.8%</span> WAIT TIME)
        </div>

        <div class="grid grid-cols-2 gap-2 mb-2">
          <a href="/brand-kit/market-domains" onclick="return navTo(event, '/brand-kit/market-domains')" class="route-link p-2.5 surface-card block hover:border-[#FF4F00]">
            <div class="flex justify-between font-mono-tech text-xs">
              <span class="font-bold">01. Market Scout</span>
              <span id="badge_01_research" style="color: var(--cockpit-green);">✓</span>
            </div>
            <div id="leftTamLabel" class="text-xs font-semibold mt-1 truncate">Awaiting Research</div>
            <div class="text-xs" style="color: var(--ink-muted);">3 rivals mapped</div>
          </a>

          <a href="/brand-kit/market-domains" onclick="return navTo(event, '/brand-kit/market-domains')" class="route-link p-2.5 surface-card block hover:border-[#FF4F00]">
            <div class="flex justify-between font-mono-tech text-xs">
              <span class="font-bold">03. Name Finder</span>
              <span id="badge_03_domain" style="color: var(--cockpit-green);">✓</span>
            </div>
            <div id="leftDomainLabel" class="text-xs font-semibold mt-1 truncate">Awaiting Domains</div>
            <div class="text-xs" style="color: var(--ink-muted);">Live DNS Verified</div>
          </a>
        </div>

        <a href="/logo-picker" onclick="return navTo(event, '/logo-picker')" id="leftVisualCard" class="route-link p-3 surface-card mb-2 block hover:border-[#FF4F00]">
          <div class="flex items-center justify-between font-mono-tech text-xs">
            <span class="font-bold">02. Logo & Vibe Artist</span>
            <span id="leftVisualBadge" class="px-1.5 py-0.5 font-bold">WAITING FOR YOU</span>
          </div>
          <div id="leftVisualSub" class="text-xs font-semibold mt-1">Nanobanana 2 Active</div>
          <div id="leftVisualVibeSub" class="text-xs truncate" style="color: var(--ink-muted);">Awaiting Vibe Selection</div>
        </a>

        <div class="space-y-1.5">
          <a href="/brand-kit/reels-ads" onclick="return navTo(event, '/brand-kit/reels-ads')" class="route-link p-2 surface-card flex items-center justify-between hover:border-[#FF4F00]">
            <div>
              <div class="font-mono-tech text-xs font-bold">04. India City & Reels Planner</div>
              <div class="text-xs" style="color: var(--ink-muted);">10 Reel scripts + WhatsApp flow</div>
            </div>
            <span id="badge_04_gtm" class="font-mono-tech text-xs font-bold" style="color: var(--cockpit-green);">DONE</span>
          </a>

          <a href="/brand-kit/online-store" onclick="return navTo(event, '/brand-kit/online-store')" class="route-link p-2 surface-card flex items-center justify-between hover:border-[#FF4F00]">
            <div>
              <div class="font-mono-tech text-xs font-bold">05. Online Store Builder</div>
              <div class="text-xs" style="color: var(--ink-muted);">Synced with your logo & menu</div>
            </div>
            <span id="badge_05_shopify" class="font-mono-tech text-xs font-bold" style="color: var(--cockpit-green);">DONE</span>
          </a>

          <a href="/brand-kit/reels-ads" onclick="return navTo(event, '/brand-kit/reels-ads')" class="route-link p-2 surface-card flex items-center justify-between hover:border-[#FF4F00]">
            <div>
              <div class="font-mono-tech text-xs font-bold">06. Instagram & Google Ads</div>
              <div class="text-xs" style="color: var(--ink-muted);">30-day ₹500/d→₹2,000/d plan</div>
            </div>
            <span id="badge_06_ads" class="font-mono-tech text-xs font-bold" style="color: var(--cockpit-green);">DONE</span>
          </a>

          <a href="/brand-kit/ai-search" onclick="return navTo(event, '/brand-kit/ai-search')" class="route-link p-2 surface-card flex items-center justify-between hover:border-[#FF4F00]">
            <div>
              <div class="font-mono-tech text-xs font-bold">07. Google & ChatGPT Ranker</div>
              <div class="text-xs" style="color: var(--ink-muted);">5 AI citation FAQ pages</div>
            </div>
            <span id="badge_07_seo_geo" class="font-mono-tech text-xs font-bold" style="color: var(--cockpit-green);">DONE</span>
          </a>

          <a href="/brand-kit/master-plan" onclick="return navTo(event, '/brand-kit/master-plan')" class="route-link p-2.5 btn-primary-ink flex items-center justify-between">
            <div>
              <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">08. 90-Day Master Playbook</div>
              <div class="text-xs opacity-80">Complete Brand Launch Bible</div>
            </div>
            <span id="badge_08_report" class="font-mono-tech text-xs font-bold text-[#4ADE80]">READY</span>
          </a>
        </div>
      </div>

      <div class="p-3 surface-subtle mt-4">
        <div class="font-mono-tech text-xs font-bold mb-1">🔄 SMART RE-RUN (DIRTY-NODE CACHE)</div>
        <p class="text-xs mb-2" style="color: var(--ink-secondary);">
          Change your logo, color, or ad vibe in Step 3 anytime—your Online Store & Ads update automatically while keeping Market Research cached!
        </p>
        <a href="/logo-picker" onclick="return navTo(event, '/logo-picker')" class="block text-center w-full py-1.5 btn-cockpit surface-card font-mono-tech text-xs font-bold">
          🎨 OPEN LOGO & VIBE STUDIO
        </a>
      </div>
    </aside>

    <!-- CENTER PANE -->
    <section class="col-span-12 lg:col-span-6 flex flex-col min-h-0" style="background-color: var(--bg-card);">

      <!-- =============================================================== -->
      <!-- ROUTE /logo-picker : HIGH-ENERGY BRAND IDENTITY & AD VIBE STUDIO-->
      <!-- =============================================================== -->
      <div id="hitlCheckpointView" class="hidden p-6 flex-1 overflow-y-auto bg-dot-matrix">
        <div class="retro-box-lg p-6 animate-stage space-y-5">
          <!-- Cockpit Alert Header -->
          <div class="p-3 flex items-center justify-between cockpit-alert-flash" style="background-color: var(--cockpit-red); color: #FFFFFF;">
            <div class="flex items-center gap-2 font-mono-tech text-xs font-bold">
              <span>🚨 STEP 3 OF 4 // BRAND IDENTITY, PACKAGING & ADVERTISING VIBE STUDIO</span>
            </div>
            <span class="font-mono-tech text-xs font-bold">NANOBANANA 2 + GROQ</span>
          </div>

          <!-- LIVE ADVERTISING VIBE STEERING BAR (Let the user steer or regenerate the creative vibe!) -->
          <div class="p-4 surface-card space-y-3" style="border: 1.5px solid var(--border-strong);">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">🎬 STEER THE ADVERTISING VIBE & VISUAL MOOD:</span>
                <p class="text-xs mt-0.5" style="color: var(--ink-secondary);">
                  Not feeling these vibes? Click a creative direction below or describe the exact mood, ingredient story, or ad aesthetic you want:
                </p>
              </div>
            </div>

            <div id="dynamicVibeChipsContainer" class="flex flex-wrap gap-1.5 text-xs font-mono-tech"></div>

            <div class="flex gap-2">
              <input id="customAdVibeInput" type="text" placeholder="Type any custom ad vibe (e.g., 'Earthy olive grove green with warm crusty bread gold, anti-junk-food manifesto ads')..." class="flex-1 px-3 py-2 surface-subtle text-xs font-medium focus:outline-none" />
              <button onclick="regenerateConceptsFromVibeInput()" id="btnRegenVibe" class="btn-cockpit btn-primary-ink px-4 py-2 font-mono-tech text-xs font-bold shrink-0">
                ✨ REGENERATE 3 CONCEPTS
              </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1">
              <input id="tasteCritiqueInput" type="text" placeholder="Taste critique: e.g. 'More earthy, less corporate, bolder icon'..." class="md:col-span-1 px-3 py-1.5 surface-subtle text-xs focus:outline-none" />
              <select id="lockPaletteSelect" class="px-2.5 py-1.5 surface-subtle text-xs font-mono-tech focus:outline-none">
                <option value="">Palette Lock: Free Explore</option>
                <option value="0">Keep Direction A Palette</option>
                <option value="1">Keep Direction B Palette</option>
                <option value="2">Keep Direction C Palette</option>
              </select>
              <select id="lockNameSelect" class="px-2.5 py-1.5 surface-subtle text-xs font-mono-tech focus:outline-none">
                <option value="">Name Lock: Free Explore</option>
                <option value="0">Keep Direction A Name</option>
                <option value="1">Keep Direction B Name</option>
                <option value="2">Keep Direction C Name</option>
              </select>
            </div>
          </div>

          <!-- RICH BRAND IDENTITY & AD VIBE DECKS (3 AI + Optional Founder Custom Direction D) -->
          <div id="conceptsGridContainer" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>

          <!-- FOUNDER STUDIO: CREATE MY OWN CONCEPT -->
          <details class="p-4 surface-card" style="border: 1.5px solid var(--border-strong);">
            <summary class="cursor-pointer font-mono-tech text-xs font-bold flex items-center justify-between" style="color: var(--accent-orange);">
              <span>✏️ OR CREATE YOUR OWN BRAND CONCEPT FROM SCRATCH (DIRECTION D)</span>
              <span class="text-[11px]" style="color: var(--ink-muted);">Click to expand</span>
            </summary>
            <div class="mt-3 pt-3 space-y-3" style="border-top: 1px solid var(--border-hairline);">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input id="ownNameInput" type="text" placeholder="Your Brand Name (e.g. TerraLoom)" class="px-2.5 py-1.5 surface-subtle text-xs font-bold" />
                <input id="ownTaglineInput" type="text" placeholder="Tagline (e.g. RAIN-PROOF MERINO)" class="px-2.5 py-1.5 surface-subtle text-xs" />
                <input id="ownMoodInput" type="text" placeholder="Mood/Archetype (e.g. Alpine Heritage)" class="px-2.5 py-1.5 surface-subtle text-xs" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input id="ownSymbolInput" type="text" placeholder="Logo symbol idea (e.g. Mountain peak with woven wave)" class="px-2.5 py-1.5 surface-subtle text-xs" />
                <input id="ownAdHookInput" type="text" placeholder="Your Ad Hook (e.g. Dry feet through any monsoon.)" class="px-2.5 py-1.5 surface-subtle text-xs" />
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-center text-xs font-mono-tech">
                <label class="flex items-center gap-2 surface-subtle px-2.5 py-1.5">
                  <span>Primary</span>
                  <input id="ownColor0" type="color" value="#2A5D3B" class="w-7 h-6 cursor-pointer" />
                </label>
                <label class="flex items-center gap-2 surface-subtle px-2.5 py-1.5">
                  <span>Ink</span>
                  <input id="ownColor1" type="color" value="#1C1A17" class="w-7 h-6 cursor-pointer" />
                </label>
                <label class="flex items-center gap-2 surface-subtle px-2.5 py-1.5">
                  <span>Surface</span>
                  <input id="ownColor2" type="color" value="#F4F1EA" class="w-7 h-6 cursor-pointer" />
                </label>
                <select id="ownFontSelect" class="px-2 py-1.5 surface-subtle text-xs">
                  <option value="Fraunces Serif + Space Mono">Fraunces + Space Mono</option>
                  <option value="Syne Bold + Plus Jakarta Sans">Syne + Plus Jakarta</option>
                  <option value="Merriweather Serif + Montserrat">Merriweather + Montserrat</option>
                  <option value="Instrument Serif + Inter">Instrument + Inter</option>
                </select>
              </div>
              <button onclick="createCustomBrandConcept()" id="btnCreateOwnConcept" class="btn-cockpit btn-primary-ink px-4 py-2 font-mono-tech text-xs font-bold">
                ➕ CREATE &amp; SELECT MY OWN CONCEPT
              </button>
            </div>
          </details>

          <!-- Custom Fine-Tuning Controls -->
          <div class="p-4 surface-subtle space-y-3">
            <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">
              🎛️ CUSTOMIZE LOCKED BRAND DETAILS (OPTIONAL OVERRIDE):
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block font-mono-tech text-xs mb-1">Brand Name:</label>
                <input id="customBrandNameInput" type="text" placeholder="Brand Name" class="w-full px-2.5 py-1.5 surface-card font-bold text-xs" />
              </div>
              <div>
                <label class="block font-mono-tech text-xs mb-1">Website (.in / .com):</label>
                <input id="customDomainInput" type="text" placeholder="brand.in" class="w-full px-2.5 py-1.5 surface-card font-mono-tech text-xs" />
              </div>
              <div>
                <label class="block font-mono-tech text-xs mb-1">Primary Brand Color:</label>
                <div class="flex items-center gap-2">
                  <input id="customColorPicker" type="color" value="#111110" onchange="document.getElementById('customColorHex').value = this.value" class="h-8 w-12 cursor-pointer border-0 p-0" />
                  <input id="customColorHex" type="text" value="#111110" oninput="document.getElementById('customColorPicker').value = this.value" class="w-full px-2 py-1.5 surface-card font-mono-tech text-xs" />
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3" style="border-top: 1px solid var(--border-hairline);">
            <span class="font-mono-tech text-xs" style="color: var(--ink-muted);">
              ✓ Locking this concept dispatches Agents 04–08 to build your Store, Menu/SKUs, Reels & Ads in this exact vibe.
            </span>
            <a href="/brand-kit/master-plan" onclick="return lockVisualAndRunDownstream(event)" id="btnLockVisual" class="btn-cockpit px-6 py-3 font-mono-tech text-xs font-bold" style="background-color: var(--cockpit-green); color: #FFF;">
              LOCK THIS IDENTITY & BUILD MY STORE + ADS →
            </a>
          </div>
        </div>
      </div>

      <!-- ROUTES /brand-kit/* : STAGE 04 FULL DELIVERABLES TABS -->
      <div id="fullDeliverablesView" class="flex-1 flex flex-col min-h-0">
        <div class="px-4 flex items-center justify-between overflow-x-auto shrink-0" style="background-color: var(--bg-subtle); border-bottom: 1px solid var(--border-hairline);">
          <div class="flex items-center gap-2">
            <a href="/brand-kit/master-plan" onclick="return navTo(event, '/brand-kit/master-plan')" id="tab_bible" class="route-link py-3 px-2 text-xs font-mono-tech font-bold border-b-2 border-current">
              📘 1. 90-Day Master Plan
            </a>
            <a href="/brand-kit/online-store" onclick="return navTo(event, '/brand-kit/online-store')" id="tab_shopify" class="route-link py-3 px-2 text-xs font-mono-tech">
              🛒 2. Your Online Store (Live)
            </a>
            <a href="/brand-kit/market-domains" onclick="return navTo(event, '/brand-kit/market-domains')" id="tab_research" class="route-link py-3 px-2 text-xs font-mono-tech">
              🔍 3. Market & Website Name
            </a>
            <a href="/brand-kit/reels-ads" onclick="return navTo(event, '/brand-kit/reels-ads')" id="tab_gtm_ads" class="route-link py-3 px-2 text-xs font-mono-tech">
              📣 4. Reels, WhatsApp & Ads
            </a>
            <a href="/brand-kit/ai-search" onclick="return navTo(event, '/brand-kit/ai-search')" id="tab_geo" class="route-link py-3 px-2 text-xs font-mono-tech">
              🤖 5. Google & ChatGPT Rank
            </a>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-6">
          <!-- TAB 1: /brand-kit/master-plan -->
          <div id="panel_bible" class="space-y-5 animate-stage">
            <div class="p-3 flex items-center justify-between font-mono-tech text-xs" style="background-color: var(--cockpit-green-soft); color: var(--cockpit-green); border: 1px solid var(--cockpit-green);">
              <span><strong>✓ MEMORY COMPOUNDING VERIFIED:</strong> All 8 specialists combined your choices with 0 re-asked questions.</span>
              <span>/output/LaunchBible.md</span>
            </div>

            <div class="p-6 retro-box flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div id="bibleCategoryTag" class="font-mono-tech text-xs" style="color: var(--ink-muted);">OFFICIAL BRAND PLAYBOOK</div>
                <h2 class="font-editorial text-4xl mt-0.5"><span class="dyn-brand-name">Olive & Sear</span> — Ready to Launch</h2>
                <p id="bibleCitiesEcho" class="text-xs mt-1" style="color: var(--ink-secondary);"></p>
                <div class="flex flex-wrap items-center gap-2 mt-3 font-mono-tech text-xs">
                  <span class="px-2 py-1 surface-subtle">🌐 Website: <strong class="dyn-domain">oliveandsear.in</strong></span>
                  <span class="px-2 py-1 surface-subtle">🎨 Brand Color: <strong class="dyn-color-hex">#4A6B22</strong></span>
                  <span class="px-2 py-1 surface-subtle">📊 Market Size: <strong id="bibleTamEcho">₹2,140 Cr</strong></span>
                </div>
              </div>

              <div id="bibleLogoBox" class="w-44 h-28 flex flex-col items-center justify-center p-3 text-center shrink-0 border-2 border-black"></div>
            </div>

            <div id="roadmapContainer" class="space-y-2.5"></div>
          </div>

          <!-- TAB 2: /brand-kit/online-store -->
          <div id="panel_shopify" class="hidden space-y-5 animate-stage">
            <div class="p-3 surface-subtle flex items-center justify-between font-mono-tech text-xs">
              <span>🎨 <strong>LIVE MEM0 PALETTE & MENU SYNC:</strong> Storefront uses <strong class="dyn-color-hex">#4A6B22</strong> & bespoke catalog items.</span>
              <a href="/logo-picker" onclick="return navTo(event, '/logo-picker')" class="underline font-bold" style="color: var(--accent-orange);">Change Brand Color / Vibe →</a>
            </div>

            <div class="retro-box overflow-hidden">
              <div id="storeTopBar" class="px-3 py-2 bg-[#141413] text-white font-mono-tech text-xs flex items-center justify-between">
                <span>LIVE SHOPIFY DAWN STOREFRONT — https://<span class="dyn-domain">oliveandsear.in</span></span>
                <span class="text-[#4ADE80]">● 1-Tap UPI & COD Enabled</span>
              </div>
              <div id="storeCanvasBg" class="p-6" style="background-color: var(--bg-canvas);">
                <div class="flex items-center justify-between pb-4 mb-5" style="border-bottom: 1px solid var(--border-hairline);">
                  <div class="flex items-center gap-2">
                    <span id="storeNavEmblem" class="inline-block"></span>
                    <span class="font-fraunces font-black text-xl dyn-brand-name">Olive & Sear</span>
                  </div>
                  <div class="flex items-center gap-4 text-xs font-mono-tech">
                    <span>Signature Menu</span>
                    <span>Our Ingredients</span>
                    <span>Combo Boxes</span>
                    <span id="storeCartBtn" class="px-2.5 py-1 text-white font-bold" style="background-color: #4A6B22;">Order (0)</span>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div class="md:col-span-7 space-y-3">
                    <span id="storeAnnouncementBadge" class="font-mono-tech text-xs px-2 py-0.5 btn-primary-ink inline-block"></span>
                    <h3 id="storeHeroHeadline" class="font-editorial text-3xl leading-tight"></h3>
                    <p id="storeHeroSub" class="text-xs" style="color: var(--ink-secondary);"></p>
                    <button id="storeHeroCta" class="btn-cockpit px-5 py-2.5 text-white font-mono-tech text-xs font-bold" style="background-color: #4A6B22;">
                      ORDER NOW →
                    </button>
                  </div>

                  <div id="storeProductsList" class="md:col-span-5 surface-card p-4 space-y-2 font-mono-tech text-xs"></div>
                </div>
              </div>
            </div>

            <div>
              <div class="font-mono-tech text-xs font-bold mb-1.5">💻 GENERATED SHOPIFY DAWN AST PATCH (/shopify/theme-settings.json)</div>
              <pre id="shopifyJsonCode" class="p-4 bg-[#141413] text-[#F5F3EE] font-mono-tech text-xs overflow-x-auto"></pre>
            </div>
          </div>

          <!-- TAB 3: /brand-kit/market-domains -->
          <div id="panel_research" class="hidden space-y-5 animate-stage">
            <div class="p-4 surface-card space-y-2">
              <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">01. MARKET OPPORTUNITY & WHITESPACE (FROM AGENT 01)</div>
              <div id="researchTamHeadline" class="font-bold text-sm"></div>
              <p id="researchWhitespaceBody" class="text-xs" style="color: var(--ink-secondary);"></p>
            </div>

            <div class="space-y-2">
              <div class="font-mono-tech text-xs font-bold">INDIAN COMPETITOR BENCHMARK</div>
              <div id="competitorsTable" class="surface-card divide-y font-mono-tech text-xs" style="border-color: var(--border-hairline);"></div>
            </div>

            <div class="space-y-2">
              <div class="font-mono-tech text-xs font-bold">03. TOP 5 AVAILABLE DOMAINS (FROM 15 RDAP CHECKS)</div>
              <div id="domainsTable" class="surface-card divide-y font-mono-tech text-xs" style="border-color: var(--border-hairline);"></div>
            </div>
          </div>

          <!-- TAB 4: /brand-kit/reels-ads -->
          <div id="panel_gtm_ads" class="hidden space-y-5 animate-stage">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 surface-card space-y-2">
                <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">04. INDIA CITY PRIORITY & CREATOR SEEDING</div>
                <div id="gtmCitiesOrder" class="font-bold text-sm"></div>
                <div id="gtmInfluencerBrief" class="text-xs" style="color: var(--ink-secondary);"></div>
              </div>

              <div class="p-4 surface-card space-y-2">
                <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">06. 30-DAY AD BUDGET PACING (₹500/d → ₹2,000/d)</div>
                <div id="adsPacingList" class="font-mono-tech text-xs space-y-1.5"></div>
              </div>
            </div>

            <div class="space-y-2">
              <div class="font-mono-tech text-xs font-bold">🎬 10 SHOOT-READY INSTAGRAM REEL HOOKS (MATCHING YOUR AD VIBE)</div>
              <div id="reelsListContainer" class="surface-card p-4 space-y-2 text-xs"></div>
            </div>

            <div class="space-y-2">
              <div class="font-mono-tech text-xs font-bold">📣 META AD CREATIVES & GOOGLE SEARCH CAMPAIGNS</div>
              <div id="metaAdsContainer" class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs"></div>
            </div>
          </div>

          <!-- TAB 5: /brand-kit/ai-search -->
          <div id="panel_geo" class="hidden space-y-4 animate-stage">
            <div class="p-4 surface-subtle">
              <div class="font-mono-tech text-xs font-bold mb-1">🤖 GENERATIVE ENGINE OPTIMIZATION (<a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">GEO</a>) — RANK ON CHATGPT, PERPLEXITY & GOOGLE AI</div>
              <p class="text-xs" style="color: var(--ink-secondary);">
                Agent 07 generated 5 structured Q&A pages with embedded <code>FAQPage</code> JSON-LD schema so AI search engines cite <strong class="dyn-brand-name">Olive & Sear</strong> (<strong class="dyn-domain">oliveandsear.in</strong>) directly.
              </p>
            </div>

            <div id="geoFaqsContainer" class="space-y-3"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- RIGHT PANE: MEM0 SHARED MEMORY INSPECTOR -->
    <aside class="col-span-12 lg:col-span-3 p-4 pt-5 flex flex-col justify-between overflow-y-auto" style="border-left: 1.5px solid var(--border-strong); background-color: var(--bg-canvas);">
      <div class="flex-1 flex flex-col min-h-0">
        <div class="flex items-center justify-between pb-3 mb-3" style="border-bottom: 1px solid var(--border-hairline);">
          <div>
            <div class="font-mono-tech text-xs font-bold">SHARED TEAM MEMORY (<a href="/glossary" onclick="return navTo(event, '/glossary')" class="glossary-term">Mem0</a>)</div>
            <div class="text-xs" style="color: var(--ink-muted);">Live synced across all open windows</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-1 p-1 surface-subtle mb-3 font-mono-tech text-xs">
          <button onclick="toggleMemoryFormat('notebook')" id="memBtnNotebook" class="py-1 font-bold btn-primary-ink">📋 Simple Notes</button>
          <button onclick="toggleMemoryFormat('json')" id="memBtnJson" class="py-1">⚙️ Raw Mem0 JSON</button>
        </div>

        <div id="memNotebookView" class="flex-1 overflow-y-auto space-y-2.5 text-xs">
          <div class="p-3 surface-card">
            <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">1. CHOSEN BRAND & WEBSITE</div>
            <div class="font-bold text-sm mt-0.5 dyn-brand-name">Olive & Sear</div>
            <div class="font-mono-tech text-xs" style="color: var(--ink-muted);">Domain: <span class="dyn-domain">oliveandsear.in</span></div>
          </div>

          <div class="p-3 surface-card">
            <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">2. LOCKED PALETTE & AD VIBE</div>
            <div class="flex items-center gap-2 mt-1">
              <span id="memColorSwatch" class="w-5 h-5 inline-block border border-black" style="background-color: #4A6B22;"></span>
              <span class="font-mono-tech font-bold dyn-color-hex">#4A6B22</span>
            </div>
            <div id="memVibeNote" class="text-xs mt-1 font-medium" style="color: var(--ink-secondary);"></div>
          </div>

          <div class="p-3 surface-card">
            <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">3. TARGET INDIA CITIES</div>
            <div id="memCitiesNote" class="font-semibold mt-0.5">Bengaluru → Mumbai → Hyderabad</div>
          </div>

          <div class="p-3 surface-card">
            <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">4. COMPOUNDING AUDIT CHECKS</div>
            <div id="compoundingChecksList" class="space-y-1 mt-1 font-mono-tech text-xs"></div>
          </div>
        </div>

        <pre id="memJsonView" class="hidden flex-1 bg-[#141413] text-[#F5F3EE] p-3 font-mono-tech text-xs overflow-y-auto"></pre>
      </div>

      <div class="pt-3 mt-3 space-y-2" style="border-top: 1px solid var(--border-hairline);">
        <div class="grid grid-cols-2 gap-1.5">
          <a id="previewSiteLink" href="/preview?namespace=prod/olive-burger-04" target="_blank" class="block text-center py-2 btn-cockpit btn-primary-ink font-mono-tech text-[11px] font-bold">
            🌐 LIVE STOREFRONT
          </a>
          <a id="brandBookLink" href="/api/download/brand-book?namespace=prod/olive-burger-04" target="_blank" class="block text-center py-2 btn-cockpit surface-card font-mono-tech text-[11px] font-bold">
            📘 BRAND BOOK (PDF)
          </a>
          <a id="shopifyCsvLink" href="/api/download/shopify-csv?namespace=prod/olive-burger-04" download="shopify-products.csv" class="block text-center py-2 btn-cockpit surface-card font-mono-tech text-[11px] font-bold">
            📊 SHOPIFY CSV
          </a>
          <a id="brandKitLink" href="/api/download/brand-kit?namespace=prod/olive-burger-04" download="brand-and-packaging-kit.json" class="block text-center py-2 btn-cockpit surface-card font-mono-tech text-[11px] font-bold">
            📦 BRAND &amp; LABEL KIT
          </a>
        </div>
        <a id="websitePromptLink" href="/api/download/website-prompt?namespace=prod/olive-burger-04" download="website-llm-prompt.txt" class="block text-center w-full py-2 btn-cockpit surface-card font-mono-tech text-[11px] font-bold">
          🤖 DOWNLOAD WEBSITE LLM PROMPT (.TXT)
        </a>
        <a id="downloadBibleLink" href="/api/download/launch-bible?namespace=prod/olive-burger-04" download="LaunchBible.md" class="block text-center w-full py-2.5 btn-cockpit font-mono-tech text-xs font-bold" style="background-color: var(--accent-orange); color: #FFF;">
          ⬇ DOWNLOAD LAUNCH BIBLE (.MD)
        </a>
      </div>
    </aside>
  </div>

  <!-- ROUTE /glossary -->
  <main id="stageGlossary" class="hidden flex-1 bg-dot-matrix p-6 md:p-10 flex items-center justify-center">
    <div class="max-w-3xl w-full retro-box-lg p-8 animate-stage">
      <div class="flex items-center justify-between pb-4 mb-6" style="border-bottom: 1.5px solid var(--border-strong);">
        <div>
          <span class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">📖 PLAIN-ENGLISH COCKPIT MANUAL (ROUTE: /glossary)</span>
          <h1 class="font-editorial text-4xl mt-1">What every technical term means in everyday language</h1>
        </div>
        <a href="/idea" onclick="return navTo(event, '/idea')" class="btn-cockpit surface-card px-3 py-1.5 font-mono-tech text-xs font-bold">
          ← Back to Workshop
        </a>
      </div>

      <div class="space-y-3 text-xs">
        <div class="p-4 surface-card">
          <div class="font-mono-tech font-bold text-sm" style="color: var(--accent-orange);">1. Mem0 (Shared Team Memory)</div>
          <p class="mt-1"><strong>Simple meaning:</strong> Imagine all 8 specialists sitting around one table with a shared notebook. When you pick your Advertising Vibe and Olive-Green Logo with Specialist #2, they write it in this notebook so the Website Builder (#5) and Ad Manager (#6) automatically use your exact color, menu items, and tone without asking you again.</p>
        </div>

        <div class="p-4 surface-card">
          <div class="font-mono-tech font-bold text-sm" style="color: var(--accent-orange);">2. Mastra Workflow DAG (Parallel Teamwork)</div>
          <p class="mt-1"><strong>Simple meaning:</strong> Instead of 8 workers standing in a slow single-file line, workers who don't depend on each other (like the Market Scout and the Website Name Finder) work at the exact same time—cutting your wait time by ~42%.</p>
        </div>

        <div class="p-4 surface-card">
          <div class="font-mono-tech font-bold text-sm" style="color: var(--accent-orange);">3. HITL (Human-in-the-Loop Checkpoint & Dirty-Node Re-run)</div>
          <p class="mt-1"><strong>Simple meaning:</strong> The AI never forces a generic logo or vibe on your brand. It pauses in Step 3 so <strong>you</strong> can steer the advertising vibe, pick Concept A/B/C, or customize colors. If you change your mind later, only the Store & Ads re-run—your Market Research stays cached!</p>
        </div>

        <div class="p-4 surface-card">
          <div class="font-mono-tech font-bold text-sm" style="color: var(--accent-orange);">4. RDAP Domain Check (Website Name Availability)</div>
          <p class="mt-1"><strong>Simple meaning:</strong> Checks live DNS/internet registries to verify that a website address (like <code>oliveandsear.in</code>) is available to register for ₹799/year.</p>
        </div>

        <div class="p-4 surface-card">
          <div class="font-mono-tech font-bold text-sm" style="color: var(--accent-orange);">5. GEO (Generative Engine Optimization — ChatGPT & AI Ranking)</div>
          <p class="mt-1"><strong>Simple meaning:</strong> Traditional SEO helps you show up on Google links. <strong>GEO</strong> writes special Question-and-Answer pages so when customers ask <strong>ChatGPT, Perplexity, or Google AI</strong> <em>“What is the healthiest burger brand in India?”</em>, the AI recommends your brand by name.</p>
        </div>
      </div>
    </div>
  </main>

  <script>
    let activeNamespace = localStorage.getItem('brander_ns') || 'prod/olive-burger-04';
    let latestMemory = null;
    let latestCompounding = null;
    const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('brander_live_sync') : null;

    if (syncChannel) {
      syncChannel.onmessage = (ev) => {
        if (ev.data && ev.data.type === 'MEMORY_UPDATED') {
          if (ev.data.namespace) {
            activeNamespace = ev.data.namespace;
          }
          fetchMemoryState();
        }
      };
    }

    /**
     * Bespoke Vector SVG Emblem Studio Renderer
     * Renders Nanobanana 2 generated custom SVG elements with responsive styling and viewBox scaling
     */
    function buildVectorEmblemSvg(conceptOrMotif, primaryHex, inkHex, surfaceHex, size = 48) {
      const imgUrl = typeof conceptOrMotif === 'object' && conceptOrMotif !== null ? conceptOrMotif.image_url : null;
      if (imgUrl && typeof imgUrl === 'string' && (imgUrl.startsWith('/api/assets/logos/') || imgUrl.startsWith('data:image/'))) {
        return \`<img src="\${imgUrl}" alt="Brand Logo" width="\${size}" height="\${size}" style="width:\${size}px;height:\${size}px;border-radius:14px;object-fit:cover;border:2px solid \${primaryHex};background:\${surfaceHex};" />\`;
      }
      const customSvg = typeof conceptOrMotif === 'object' && conceptOrMotif !== null ? conceptOrMotif.custom_svg_elements : null;
      if (customSvg && typeof customSvg === 'string' && customSvg.includes('<')) {
        return \`<svg width="\${size}" height="\${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: \${primaryHex};" class="nanobanana-mark">
          <rect x="3" y="3" width="74" height="74" rx="16" fill="\${surfaceHex}" stroke="\${primaryHex}" stroke-width="2"/>
          \${customSvg}
        </svg>\`;
      }

      // Responsive geometric emblem fallback
      return \`<svg width="\${size}" height="\${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: \${primaryHex};">
        <rect x="4" y="4" width="72" height="72" rx="16" fill="\${surfaceHex}" stroke="\${primaryHex}" stroke-width="2.5"/>
        <circle cx="40" cy="40" r="22" stroke="\${primaryHex}" stroke-width="2.5" fill="none"/>
        <polygon points="40,24 54,48 26,48" stroke="\${primaryHex}" stroke-width="2.5" fill="\${primaryHex}" fill-opacity="0.18"/>
        <circle cx="40" cy="40" r="4.5" fill="\${primaryHex}"/>
      </svg>\`;
    }

    function navTo(event, path) {
      if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1)) {
        return true;
      }
      if (event) event.preventDefault();
      window.history.pushState({}, '', path);
      renderRoute(path);
      return false;
    }

    window.addEventListener('popstate', () => {
      renderRoute(window.location.pathname);
    });

    function renderRoute(pathname) {
      const s0 = document.getElementById('stage0');
      const s1 = document.getElementById('stage1');
      const s2 = document.getElementById('stage2');
      const studio = document.getElementById('studioContainer');
      const hitl = document.getElementById('hitlCheckpointView');
      const fullView = document.getElementById('fullDeliverablesView');
      const glossary = document.getElementById('stageGlossary');

      [s0, s1, s2, studio, glossary].forEach(el => el.classList.add('hidden'));
      ['navStage0', 'navStage1', 'navStage2', 'navStage3', 'navStage4'].forEach(id => {
        document.getElementById(id)?.classList.remove('active');
      });

      const leftVisBadge = document.getElementById('leftVisualBadge');

      if (pathname === '/glossary') {
        glossary.classList.remove('hidden');
        setCockpitBanner('green', '📖 SIMPLE GUIDE');
        return;
      }

      if (pathname === '/idea') {
        s1.classList.remove('hidden');
        document.getElementById('navStage1').classList.add('active');
        setCockpitBanner('green', 'STEP 1: ENTER IDEA');
        return;
      }

      if (pathname === '/questions') {
        s2.classList.remove('hidden');
        document.getElementById('navStage2').classList.add('active');
        document.getElementById('stage2IdeaEcho').textContent = '“' + document.getElementById('founderPromptInput').value + '”';
        renderDynamicQuestionsGrid();
        setCockpitBanner('amber', '🔔 ACTION: LOCK STRATEGY & VIBE');
        return;
      }

      if (pathname === '/logo-picker') {
        studio.classList.remove('hidden');
        hitl.classList.remove('hidden');
        fullView.classList.add('hidden');
        document.getElementById('navStage3').classList.add('active');
        setCockpitBanner('red', '🚨 ACTION: PICK LOGO & AD VIBE');
        leftVisBadge.textContent = '🚨 PICK NOW';
        leftVisBadge.style.backgroundColor = 'var(--cockpit-red)';
        leftVisBadge.style.color = '#FFF';
        return;
      }

      if (pathname.startsWith('/brand-kit')) {
        studio.classList.remove('hidden');
        hitl.classList.add('hidden');
        fullView.classList.remove('hidden');
        document.getElementById('navStage4').classList.add('active');
        setCockpitBanner('green', '✓ ALL 8 DONE // KIT READY');
        leftVisBadge.textContent = '✓ LOCKED';
        leftVisBadge.style.backgroundColor = 'var(--cockpit-green-soft)';
        leftVisBadge.style.color = 'var(--cockpit-green)';

        let activeTab = 'bible';
        if (pathname.includes('online-store')) activeTab = 'shopify';
        else if (pathname.includes('market-domains')) activeTab = 'research';
        else if (pathname.includes('reels-ads')) activeTab = 'gtm_ads';
        else if (pathname.includes('ai-search')) activeTab = 'geo';

        ['bible', 'shopify', 'research', 'gtm_ads', 'geo'].forEach(t => {
          const btn = document.getElementById('tab_' + t);
          const panel = document.getElementById('panel_' + t);
          if (t === activeTab) {
            btn.classList.add('font-bold', 'border-b-2', 'border-current');
            panel.classList.remove('hidden');
          } else {
            btn.classList.remove('font-bold', 'border-b-2', 'border-current');
            panel.classList.add('hidden');
          }
        });
        return;
      }

      s0.classList.remove('hidden');
      document.getElementById('navStage0').classList.add('active');
      setCockpitBanner('green', 'WELCOME // READY');
    }

    function setCockpitBanner(level, text) {
      const box = document.getElementById('cockpitMasterLight');
      const label = document.getElementById('cockpitText');
      label.textContent = text;
      box.classList.remove('cockpit-alert-flash');
      if (level === 'red') {
        box.style.backgroundColor = 'var(--cockpit-red)';
        box.style.color = '#FFFFFF';
        box.style.borderColor = 'var(--cockpit-red)';
        box.classList.add('cockpit-alert-flash');
      } else if (level === 'amber') {
        box.style.backgroundColor = 'var(--cockpit-amber-soft)';
        box.style.color = 'var(--cockpit-amber)';
        box.style.borderColor = 'var(--cockpit-amber)';
      } else {
        box.style.backgroundColor = 'var(--cockpit-green-soft)';
        box.style.color = 'var(--cockpit-green)';
        box.style.borderColor = 'var(--cockpit-green)';
      }
    }

    function handleMasterLightClick(event) {
      const path = window.location.pathname;
      if (path === '/logo-picker') {
        return navTo(event, '/brand-kit/master-plan');
      }
      return navTo(event, '/logo-picker');
    }

    async function fetchMemoryState() {
      const res = await fetch('/api/memory?namespace=' + encodeURIComponent(activeNamespace));
      const data = await res.json();
      latestMemory = data.memory;
      latestCompounding = data.compoundingVerification;
      hydrateUIFromMem0();
    }

    async function submitIdeaAndGenerateQuestions(event) {
      if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1)) return true;
      if (event) event.preventDefault();

      const btn = document.getElementById('btnStep1Next');
      const rawIdea = document.getElementById('founderPromptInput').value.trim();
      if (!rawIdea) {
        alert('Please describe your product or business idea first.');
        return false;
      }

      activeNamespace = 'prod/brand-' + Date.now().toString(36);
      localStorage.setItem('brander_ns', activeNamespace);

      btn.textContent = '⚡ ORCHESTRATOR ANALYZING PRODUCT & SCOPING QUESTIONS...';
      const res = await fetch('/api/workflow/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ namespace: activeNamespace, rawIdea }),
      });
      const data = await res.json();
      latestMemory = data.memory;
      hydrateUIFromMem0();
      if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });

      btn.textContent = 'ANALYZE PRODUCT & TAILOR 4 SCOPING QUESTIONS →';
      window.history.pushState({}, '', '/questions');
      renderRoute('/questions');
      return false;
    }

    function renderDynamicQuestionsGrid() {
      const grid = document.getElementById('dynamicQuestionsGrid');
      const questions = latestMemory?.idea?.dynamic_questions || [
        {
          id: 'q1',
          title: '01. LAUNCH FORMAT & CITIES',
          used_by: 'Market Scout & City Planner',
          prompt: 'Where and how should customers buy your product first?',
          options: [
            'Bengaluru → Mumbai → Hyderabad → Delhi NCR',
            'Bengaluru & Mumbai Flagship Launch Only',
            'Pan-India D2C Online + Quick-Commerce',
          ],
          default_value: 'Bengaluru → Mumbai → Hyderabad → Delhi NCR',
        },
        {
          id: 'q2',
          title: '02. PRICING & HERO OFFER',
          used_by: 'Online Store & Catalog Builder',
          prompt: 'What price band and payment options fit your target customers?',
          options: [
            '₹279 to ₹449 · UPI + Cash on Delivery',
            '₹499 to ₹799 Premium Combo Box · UPI + Card',
            '₹199 Everyday Accessible Starter Pack',
          ],
          default_value: '₹279 to ₹449 · UPI + Cash on Delivery',
        },
        {
          id: 'q3',
          title: '03. ADVERTISING VIBE & VISUAL MOOD',
          used_by: 'Logo Artist & Ad Creative Director',
          prompt: 'What emotional vibe should your logo, colors, and ads project?',
          options: [
            'Warm Mediterranean Craft · Olive Grove Green & Toasted Sourdough Gold',
            'High-Protein Clean Cheat-Meal · Bold Athletic & Zero-Seed-Oil Proof',
            'Warm Retro Artisanal Bakery & Diner · Toasted Brioche Amber',
          ],
          default_value: 'Warm Mediterranean Craft · Olive Grove Green & Toasted Sourdough Gold',
        },
        {
          id: 'q4',
          title: '04. MARKETING WEDGE & AD SPEND',
          used_by: 'Reels, Ads & AI Search Ranker',
          prompt: 'What should our ads highlight first, and at what daily budget?',
          options: [
            '₹500/day → Ingredient Truth Comparison Reels + AI Search SEO',
            '₹1,500/day → Creator Tasting Drops + Local Pin-Code Ads',
            '₹500/day → Scale Winners to ₹2,000/day across Tier-1 Cities',
          ],
          default_value: '₹500/day → Ingredient Truth Comparison Reels + AI Search SEO',
        },
      ];

      grid.innerHTML = questions
        .map((q, idx) => {
          const inputId = 'q' + (idx + 1) + 'Custom';
          return \`
            <div class="p-4 surface-card space-y-2.5">
              <div class="flex justify-between items-center">
                <span class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">\${q.title}</span>
                <span class="text-xs font-mono-tech" style="color: var(--ink-muted);">→ \${q.used_by}</span>
              </div>
              <p class="text-xs" style="color: var(--ink-secondary);">\${q.prompt}</p>
              <div class="flex flex-wrap gap-1.5">
                \${q.options
                  .map(
                    (opt, oIdx) => \`
                  <button type="button" onclick="selectQOption(this, '\${inputId}', \${JSON.stringify(opt).replace(/"/g, '&quot;')})" class="pill-choice \${
                      oIdx === 0 ? 'selected' : ''
                    } px-2.5 py-1 text-xs font-mono-tech surface-subtle text-left">\${opt}</button>
                \`
                  )
                  .join('')}
              </div>
              <input id="\${inputId}" type="text" class="w-full px-2.5 py-1.5 text-xs surface-subtle focus:outline-none font-mono-tech" value="\${q.default_value || q.options[0]}" />
            </div>
          \`;
        })
        .join('');
    }

    async function submitQuestionsAndGoToLogoPicker(event) {
      if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1)) return true;
      if (event) event.preventDefault();

      const btn = document.getElementById('btnRunPhase1');
      btn.textContent = '⚡ RUNNING MARKET SCOUT, DOMAIN FINDER & LOGO VIBE ARTIST...';

      const payload = {
        namespace: activeNamespace,
        rawIdea: document.getElementById('founderPromptInput').value,
        clarifications: {
          target_cities: document.getElementById('q1Custom')?.value || 'Bengaluru → Mumbai → Hyderabad',
          price_and_payment: document.getElementById('q2Custom')?.value || '₹299 to ₹499 · UPI + COD',
          visual_style_and_naming: document.getElementById('q3Custom')?.value || 'Warm Mediterranean Craft',
          ad_budget_and_geo_lang: document.getElementById('q4Custom')?.value || 'Start at ₹500/day',
        },
      };

      const res = await fetch('/api/workflow/phase1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      latestMemory = data.memory;
      hydrateUIFromMem0();
      if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });

      btn.textContent = 'SAVE VIBE & LAUNCH PARALLEL AI SPECIALISTS →';
      window.history.pushState({}, '', '/logo-picker');
      renderRoute('/logo-picker');
      return false;
    }

    async function setVibePromptAndRegen(vibeText) {
      document.getElementById('customAdVibeInput').value = vibeText;
      await regenerateConceptsFromVibeInput();
    }

    async function regenerateConceptsFromVibeInput() {
      const btn = document.getElementById('btnRegenVibe');
      const vibePrompt = document.getElementById('customAdVibeInput').value.trim();
      const critiqueEl = document.getElementById('tasteCritiqueInput');
      const lockPalEl = document.getElementById('lockPaletteSelect');
      const lockNameEl = document.getElementById('lockNameSelect');
      const critiqueNotes = critiqueEl ? critiqueEl.value.trim() : '';
      const lockPaletteFromIndex = lockPalEl && lockPalEl.value !== '' ? Number(lockPalEl.value) : undefined;
      const lockNameFromIndex = lockNameEl && lockNameEl.value !== '' ? Number(lockNameEl.value) : undefined;

      if (!vibePrompt && !critiqueNotes) return;

      btn.textContent = '✨ DESIGNING 3 NEW CONCEPTS...';
      const res = await fetch('/api/workflow/regenerate-visual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          namespace: activeNamespace,
          customAdVibePrompt: vibePrompt || 'Refine visual identity from founder critique',
          critiqueNotes: critiqueNotes || undefined,
          lockPaletteFromIndex,
          lockNameFromIndex,
        }),
      });
      const data = await res.json();
      latestMemory = data.memory;
      hydrateUIFromMem0();
      if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });
      btn.textContent = '✨ REGENERATE 3 CONCEPTS';
    }

    async function createCustomBrandConcept() {
      const btn = document.getElementById('btnCreateOwnConcept');
      const name = document.getElementById('ownNameInput').value.trim();
      if (!name) {
        alert('Please enter your Brand Name first.');
        return;
      }
      btn.textContent = '🎨 BUILDING YOUR CONCEPT...';
      try {
        const res = await fetch('/api/workflow/custom-visual', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            namespace: activeNamespace,
            name,
            tagline: document.getElementById('ownTaglineInput').value.trim(),
            mood: document.getElementById('ownMoodInput').value.trim(),
            symbolIdea: document.getElementById('ownSymbolInput').value.trim(),
            adHook: document.getElementById('ownAdHookInput').value.trim(),
            palette: [
              document.getElementById('ownColor0').value,
              document.getElementById('ownColor1').value,
              document.getElementById('ownColor2').value,
            ],
            fontPairing: document.getElementById('ownFontSelect').value,
          }),
        });
        const data = await res.json();
        latestMemory = data.memory;
        hydrateUIFromMem0();
        if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });
      } finally {
        btn.textContent = '➕ CREATE & SELECT MY OWN CONCEPT';
      }
    }

    async function lockVisualAndRunDownstream(event) {
      if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1)) return true;
      if (event) event.preventDefault();

      const btn = document.getElementById('btnLockVisual');
      btn.textContent = '⚡ BUILDING STORE, MENU, REELS & AD CAMPAIGNS IN THIS VIBE...';

      const payload = {
        namespace: activeNamespace,
        chosenConceptIndex: window.__selectedConceptIdx ?? 0,
        customBrandName: document.getElementById('customBrandNameInput').value,
        customPrimaryHex: document.getElementById('customColorHex').value,
        customDomain: document.getElementById('customDomainInput').value,
        isDirtyRerun: true,
      };

      const res = await fetch('/api/workflow/phase2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      latestMemory = data.memory;
      latestCompounding = data.compoundingVerification;
      hydrateUIFromMem0();
      if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });

      btn.textContent = 'LOCK THIS IDENTITY & BUILD MY STORE + ADS →';
      window.history.pushState({}, '', '/brand-kit/master-plan');
      renderRoute('/brand-kit/master-plan');
      return false;
    }

    function hydrateUIFromMem0() {
      if (!latestMemory) return;

      const ideaRaw = latestMemory.idea?.raw || '';
      if (ideaRaw) document.getElementById('founderPromptInput').value = ideaRaw;

      const vis = latestMemory.visual;
      const dom = latestMemory.domains;
      const res = latestMemory.research;
      const gtm = latestMemory.gtm;
      const shop = latestMemory.shopify;
      const ads = latestMemory.ads;
      const seo = latestMemory.seo;
      const bible = latestMemory.bible;
      const statuses = latestMemory.dag_telemetry?.agent_statuses || {};

      const brandName = vis?.brand_name || 'Brand';
      const domainName = dom?.recommended || 'brand.in';
      const primaryHex = vis?.palette?.[0] || '#111110';
      const inkHex = vis?.palette?.[1] || '#141413';
      const surfaceHex = vis?.palette?.[2] || '#FBF7EE';
      const selectedConcept = vis?.logo_concepts?.[vis.chosen_concept || 0];

      // Update active brand badge in top bar
      const badgeText = document.querySelector('#activeBrandBadge .dyn-brand-name');
      if (badgeText) {
        badgeText.textContent = brandName !== 'Brand' ? brandName : 'Awaiting Idea';
      }

      // Update download & preview links
      const qs = '?namespace=' + encodeURIComponent(activeNamespace);
      const dlLink = document.getElementById('downloadBibleLink');
      if (dlLink) dlLink.href = '/api/download/launch-bible' + qs;
      const pvLink = document.getElementById('previewSiteLink');
      if (pvLink) pvLink.href = '/preview' + qs;
      const bbLink = document.getElementById('brandBookLink');
      if (bbLink) bbLink.href = '/api/download/brand-book' + qs;
      const csvLink = document.getElementById('shopifyCsvLink');
      if (csvLink) csvLink.href = '/api/download/shopify-csv' + qs;
      const kitLink = document.getElementById('brandKitLink');
      if (kitLink) kitLink.href = '/api/download/brand-kit' + qs;
      const wpLink = document.getElementById('websitePromptLink');
      if (wpLink) wpLink.href = '/api/download/website-prompt' + qs;

      // Update Left Sidebar Agent Status Badges honestly
      ['04_gtm', '05_shopify', '06_ads', '07_seo_geo', '08_report'].forEach(agentKey => {
        const el = document.getElementById('badge_' + agentKey);
        if (!el) return;
        const st = statuses[agentKey] || 'IDLE';
        if (st === 'COMPLETED') {
          el.textContent = agentKey === '08_report' ? 'READY' : 'DONE';
          el.style.color = agentKey === '08_report' ? '#4ADE80' : 'var(--cockpit-green)';
        } else if (st === 'RUNNING') {
          el.textContent = '⚡ RUNNING';
          el.style.color = 'var(--cockpit-amber)';
        } else {
          el.textContent = '⏳ QUEUED';
          el.style.color = 'var(--ink-muted)';
        }
      });

      document.querySelectorAll('.dyn-brand-name').forEach(el => el.textContent = brandName);
      document.querySelectorAll('.dyn-domain').forEach(el => el.textContent = domainName);
      document.querySelectorAll('.dyn-color-hex').forEach(el => el.textContent = primaryHex);

      document.getElementById('customBrandNameInput').value = brandName !== 'Brand' ? brandName : '';
      document.getElementById('customDomainInput').value = domainName !== 'brand.in' ? domainName : '';
      document.getElementById('customColorPicker').value = primaryHex;
      document.getElementById('customColorHex').value = primaryHex;
      if (vis?.ad_vibe_direction) {
        document.getElementById('customAdVibeInput').value = vis.ad_vibe_direction;
        document.getElementById('memVibeNote').textContent = 'Ad Vibe: ' + vis.ad_vibe_direction;
        document.getElementById('leftVisualVibeSub').textContent = 'Vibe: ' + vis.ad_vibe_direction;
      }

      document.getElementById('leftDomainLabel').textContent = domainName !== 'brand.in' ? domainName : 'Awaiting Domains';
      document.getElementById('leftVisualSub').textContent = brandName !== 'Brand' ? ('Picked: ' + brandName) : 'Nanobanana 2 Active';
      if (res?.market_size_inr) {
        const shortTam = res.market_size_inr.split('(')[0].trim();
        document.getElementById('leftTamLabel').textContent = shortTam;
        document.getElementById('bibleTamEcho').textContent = shortTam;
      }

      // Dynamically populate Advertising Vibe quick-chips on Step 3 from Agent 00's Q3 options + Agent 02's concepts
      const vibeChipsEl = document.getElementById('dynamicVibeChipsContainer');
      if (vibeChipsEl) {
        const q3Opts = latestMemory?.idea?.dynamic_questions?.[2]?.options || [];
        const conceptVibes = (vis?.logo_concepts || []).map(c => c.ad_vibe_label).filter(Boolean);
        const combinedVibes = Array.from(new Set([...q3Opts, ...conceptVibes])).slice(0, 4);
        vibeChipsEl.innerHTML = combinedVibes
          .map(
            v =>
              \`<button type="button" onclick="setVibePromptAndRegen(\${JSON.stringify(v).replace(/"/g, '&quot;')})" class="btn-cockpit surface-subtle px-2.5 py-1">✨ \${v}</button>\`
          )
          .join('');
      }

      // Render 3 Rich Brand Identity, Vector Emblem & Advertising Vibe Cards in Step 3
      if (vis?.logo_concepts) {
        window.__selectedConceptIdx = vis.chosen_concept || 0;
        const grid = document.getElementById('conceptsGridContainer');
        grid.className = vis.logo_concepts.length >= 4
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'
          : 'grid grid-cols-1 md:grid-cols-3 gap-4';
        grid.innerHTML = vis.logo_concepts.map((c, idx) => {
          const isSel = idx === vis.chosen_concept;
          const p0 = c.palette[0] || '#4A6B22';
          const p1 = c.palette[1] || '#1C1A17';
          const p2 = c.palette[2] || '#FBF7EE';
          const fontClass = idx === 0 ? 'font-fraunces' : idx === 1 ? 'font-syne' : 'font-jakarta';
          const emblemSvg = buildVectorEmblemSvg(c, p0, p1, p2, 54);
          const voicePills = (c.brand_voice_traits || ['Authentic', 'Clean-Label', 'Bold'])
            .map(t => \`<span class="px-1.5 py-0.5 text-[11px] font-mono-tech surface-subtle">\${t}</span>\`)
            .join('');

          return \`
            <div onclick="pickConceptCard(\${idx}, \${JSON.stringify(c.name).replace(/"/g, '&quot;')}, '\${p0}')" class="concept-card \${isSel ? 'selected' : ''} p-4 surface-card cursor-pointer flex flex-col justify-between space-y-3">
              <div>
                <!-- Header -->
                <div class="flex justify-between items-center font-mono-tech text-xs mb-2">
                  <span class="font-bold">DIRECTION \${String.fromCharCode(65 + idx)}</span>
                  <span class="px-2 py-0.5 font-bold uppercase text-white" style="background-color: \${p0};">\${c.mood}</span>
                </div>

                <!-- Bespoke Vector Logo & Packaging Lockup Canvas -->
                <div class="p-4 mb-3 border flex flex-col items-center justify-center text-center relative overflow-hidden" style="background-color: \${p1}; border-color: \${p0}; min-height: 148px;">
                  <div class="mb-2">\${emblemSvg}</div>
                  <div class="\${fontClass} text-xl font-extrabold tracking-tight" style="color: \${p2};">\${c.name}</div>
                  <div class="font-mono-tech text-[11px] tracking-widest mt-0.5" style="color: \${p0};">\${c.tagline}</div>
                  <div class="mt-2.5 px-2 py-0.5 text-[10px] font-mono-tech border" style="color: \${p2}; border-color: \${p0}; background-color: rgba(255,255,255,0.05);">
                    \${c.packaging_caption || 'SIGNATURE PACKAGING STAMP'}
                  </div>
                </div>

                <!-- Advertising Vibe & Live Ad Hook Preview -->
                <div class="p-2.5 surface-subtle mb-2.5 space-y-1" style="border-left: 3px solid \${p0};">
                  <div class="font-mono-tech text-[11px] font-bold uppercase" style="color: \${p0};">
                    📣 AD VIBE: \${c.ad_vibe_label || 'Signature Brand Angle'}
                  </div>
                  <p class="text-xs font-medium italic leading-snug" style="color: var(--ink);">
                    “\${c.sample_ad_hook || c.rationale}”
                  </p>
                </div>

                <!-- Why This Works + Voice Pillars -->
                <p class="text-xs mb-2" style="color: var(--ink-secondary);">\${c.rationale}</p>
                <div class="flex flex-wrap gap-1 mb-2">\${voicePills}</div>
                \${c.contrast_audit ? \`<div class="text-[10px] font-mono-tech mb-1" style="color: \${c.contrast_audit.wcag_aa_pass ? '#0F766E' : '#B45309'};">Contrast: \${c.contrast_audit.primary_on_surface_ratio}:1 (\${c.contrast_audit.wcag_aa_pass ? 'PASS' : 'ADJUST INK'})</div>\` : ''}
              </div>

              <!-- Palette Swatches & Typography Spec -->
              <div class="pt-2.5 flex items-center justify-between font-mono-tech text-xs" style="border-top: 1px solid var(--border-hairline);">
                <div class="flex items-center gap-1.5">
                  \${c.monogram_svg ? \`<svg viewBox="0 0 80 80" width="22" height="22" style="color: \${p0}; flex-shrink:0;" title="Favicon Monogram">\${c.monogram_svg}</svg>\` : ''}
                  <span class="w-4 h-4 inline-block border border-black" style="background-color: \${p0};" title="Primary: \${p0}"></span>
                  <span class="w-4 h-4 inline-block border border-black" style="background-color: \${p1};" title="Ink: \${p1}"></span>
                  <span class="w-4 h-4 inline-block border border-black" style="background-color: \${p2};" title="Surface: \${p2}"></span>
                  <span class="font-bold">\${p0}</span>
                </div>
                <span class="text-[11px] truncate max-w-[110px]" style="color: var(--ink-muted);">\${c.font_pairing.split('+')[0]}</span>
              </div>
            </div>
          \`;
        }).join('');
      }

      // Update Storefront & Bible Emblem
      document.getElementById('storeCartBtn').style.backgroundColor = primaryHex;
      document.getElementById('storeHeroCta').style.backgroundColor = primaryHex;
      document.getElementById('memColorSwatch').style.backgroundColor = primaryHex;
      document.getElementById('storeNavEmblem').innerHTML = buildVectorEmblemSvg(
        selectedConcept,
        primaryHex,
        inkHex,
        surfaceHex,
        28
      );

      const bibleLogoBox = document.getElementById('bibleLogoBox');
      bibleLogoBox.style.backgroundColor = inkHex;
      bibleLogoBox.style.borderColor = primaryHex;
      bibleLogoBox.innerHTML = \`
        \${buildVectorEmblemSvg(selectedConcept, primaryHex, inkHex, surfaceHex, 40)}
        <span class="font-fraunces font-bold text-base mt-1" style="color: \${surfaceHex};">\${brandName}</span>
        <span class="font-mono-tech text-[10px]" style="color: \${primaryHex};">\${selectedConcept?.tagline || 'OFFICIAL LAUNCH'}</span>
      \`;

      if (latestMemory.idea?.category) {
        document.getElementById('bibleCategoryTag').textContent =
          'OFFICIAL BRAND PLAYBOOK // ' + latestMemory.idea.category.toUpperCase();
      }

      if (gtm) {
        const citiesStr = gtm.launch_cities.join(' → ');
        document.getElementById('memCitiesNote').textContent = citiesStr;
        document.getElementById('bibleCitiesEcho').innerHTML =
          'Target Rollout: <strong>' +
          citiesStr +
          '</strong> · Ad Vibe: <strong>' +
          (vis?.ad_vibe_direction || selectedConcept?.ad_vibe_label || 'Signature') +
          '</strong>';
        document.getElementById('gtmCitiesOrder').textContent = 'Rollout Sequence: ' + citiesStr;
        document.getElementById('gtmInfluencerBrief').textContent = gtm.influencer_brief;
        document.getElementById('reelsListContainer').innerHTML = gtm.reel_ideas
          .map(r => '<div class="py-1.5 border-b border-[var(--border-hairline)]">• ' + r + '</div>')
          .join('');
      }

      if (shop) {
        document.getElementById('storeAnnouncementBadge').textContent = shop.homepage_sections.announcement_bar.text;
        document.getElementById('storeHeroHeadline').textContent = shop.homepage_sections.hero_banner.headline;
        document.getElementById('storeHeroSub').textContent = shop.homepage_sections.hero_banner.subheadline;
        document.getElementById('storeHeroCta').textContent = shop.homepage_sections.hero_banner.cta_primary_text + ' →';
        document.getElementById('storeProductsList').innerHTML =
          '<div class="font-bold mb-1">📦 3 GENERATED SHOPIFY SKUs:</div>' +
          shop.products
            .map(
              p => \`
            <div class="p-2.5 surface-subtle flex justify-between items-center gap-2">
              <div>
                <div class="font-bold">\${p.title}</div>
                <div class="text-[11px] opacity-75">\${p.badge}</div>
              </div>
              <strong class="text-sm shrink-0" style="color: \${primaryHex};">₹\${p.price_inr}</strong>
            </div>
          \`
            )
            .join('');
        document.getElementById('shopifyJsonCode').textContent = JSON.stringify(shop.theme_settings, null, 2);
      }

      if (res) {
        document.getElementById('researchTamHeadline').textContent = 'Addressable Market (TAM): ' + res.market_size_inr;
        document.getElementById('researchWhitespaceBody').textContent = res.whitespace + ' — ' + res.india_insight;
        document.getElementById('competitorsTable').innerHTML = res.competitors
          .map(
            c => \`
          <div class="p-3 grid grid-cols-12 gap-2">
            <span class="col-span-3 font-bold">\${c.name}</span>
            <span class="col-span-2">\${c.price_range_inr}</span>
            <span class="col-span-3">\${c.delivery_sla}</span>
            <span class="col-span-4" style="color: var(--ink-secondary);">Gap: \${c.vulnerability}</span>
          </div>
        \`
          )
          .join('');
      }

      if (dom) {
        document.getElementById('domainsTable').innerHTML = dom.top5
          .map(
            (d, i) => \`
          <div class="p-3 flex items-center justify-between">
            <div>
              <span class="font-bold">\${i === 0 ? '★ ' : ''}#\${i + 1} \${d.domain}</span>
              <span class="ml-2 text-xs" style="color: var(--ink-secondary);">\${d.reasoning}</span>
            </div>
            <span class="font-bold" style="color: var(--cockpit-green);">AVAILABLE · ₹\${d.price_inr_yr}/yr</span>
          </div>
        \`
          )
          .join('');
      }

      if (ads) {
        document.getElementById('adsPacingList').innerHTML = ads.pacing_30_day_plan
          .map(
            p => \`
          <div class="flex justify-between py-1 border-b border-[var(--border-hairline)]">
            <span>\${p.days} (\${p.phase.split(':')[0]}):</span>
            <strong>₹\${p.daily_budget_inr}/day (Total ₹\${p.total_phase_spend_inr})</strong>
          </div>
        \`
          )
          .join('');

        document.getElementById('metaAdsContainer').innerHTML = ads.meta_ads
          .map(
            ad => \`
          <div class="p-3.5 surface-card space-y-1.5">
            <div class="font-mono-tech font-bold text-xs" style="color: \${primaryHex};">\${ad.format.toUpperCase()} · ₹\${ad.budget_day_inr}/day</div>
            <div class="font-bold">“\${ad.hook}”</div>
            <p style="color: var(--ink-secondary);">\${ad.body}</p>
            <div class="font-mono-tech text-xs pt-1"><strong>CTA:</strong> \${ad.cta}</div>
          </div>
        \`
          )
          .join('');
      }

      if (seo) {
        document.getElementById('geoFaqsContainer').innerHTML = seo.geo_faqs
          .map(
            f => \`
          <div class="p-4 surface-card space-y-1.5">
            <div class="font-mono-tech text-xs font-bold" style="color: \${primaryHex};">AI TARGET QUERY: "\${f.target_ai_query}" (\${f.target_engines.join(', ')})</div>
            <div class="font-bold text-sm">Q: \${f.question}</div>
            <p class="text-xs" style="color: var(--ink-secondary);"><strong>Citation Block:</strong> \${f.answer_citation_block}</p>
          </div>
        \`
          )
          .join('');
      }

      if (bible) {
        document.getElementById('roadmapContainer').innerHTML =
          '<div class="font-mono-tech text-xs font-bold">🗓️ 90-DAY EXECUTION ROADMAP (STEP-BY-STEP)</div>' +
          bible.roadmap_90d
            .map(
              m => \`
            <div class="p-4 surface-card space-y-1.5">
              <div class="flex items-center justify-between font-mono-tech text-xs">
                <span class="px-2 py-0.5 btn-primary-ink font-bold">\${m.window}</span>
                <span style="color: var(--cockpit-green);">KPI: \${m.kpi}</span>
              </div>
              <div class="font-bold text-sm">\${m.title}</div>
              <ul class="text-xs space-y-1 pl-4 list-disc" style="color: var(--ink-secondary);">
                \${m.actions.map(a => '<li>' + a + '</li>').join('')}
              </ul>
            </div>
          \`
            )
            .join('');
      }

      if (latestCompounding?.checks) {
        document.getElementById('compoundingChecksList').innerHTML = latestCompounding.checks
          .map(
            c => \`
          <div class="flex items-start gap-1.5">
            <span style="color: var(--cockpit-green);">✓</span>
            <span>\${c.name}</span>
          </div>
        \`
          )
          .join('');
      }

      document.getElementById('memJsonView').textContent = JSON.stringify(latestMemory, null, 2);
    }

    function pickConceptCard(idx, name, hex) {
      window.__selectedConceptIdx = idx;
      document.getElementById('customBrandNameInput').value = name;
      document.getElementById('customColorPicker').value = hex;
      document.getElementById('customColorHex').value = hex;
      const cards = document.querySelectorAll('#conceptsGridContainer .concept-card');
      cards.forEach((c, i) => {
        if (i === idx) c.classList.add('selected');
        else c.classList.remove('selected');
      });
    }

    function selectQOption(btn, inputId, value) {
      const parent = btn.parentElement;
      Array.from(parent.children).forEach(c => c.classList.remove('selected'));
      btn.classList.add('selected');
      document.getElementById(inputId).value = value;
    }

    function toggleMemoryFormat(fmt) {
      const nb = document.getElementById('memNotebookView');
      const js = document.getElementById('memJsonView');
      const b1 = document.getElementById('memBtnNotebook');
      const b2 = document.getElementById('memBtnJson');
      if (fmt === 'notebook') {
        nb.classList.remove('hidden');
        js.classList.add('hidden');
        b1.classList.add('btn-primary-ink', 'font-bold');
        b2.classList.remove('btn-primary-ink', 'font-bold');
      } else {
        nb.classList.add('hidden');
        js.classList.remove('hidden');
        b2.classList.add('btn-primary-ink', 'font-bold');
        b1.classList.remove('btn-primary-ink', 'font-bold');
      }
    }

    function setExplainMode(mode) {
      const bSimple = document.getElementById('modeSimpleBtn');
      const bPro = document.getElementById('modeProBtn');
      if (mode === 'simple') {
        bSimple.classList.add('btn-primary-ink');
        bSimple.classList.remove('surface-card');
        bPro.classList.remove('btn-primary-ink');
        bPro.classList.add('surface-card');
        toggleMemoryFormat('notebook');
      } else {
        bPro.classList.add('btn-primary-ink');
        bPro.classList.remove('surface-card');
        bSimple.classList.remove('btn-primary-ink');
        bSimple.classList.add('surface-card');
        toggleMemoryFormat('json');
      }
    }

    function toggleTheme() {
      const html = document.documentElement;
      const btn = document.getElementById('themeToggleBtn');
      if (html.getAttribute('data-theme') === 'dark') {
        html.setAttribute('data-theme', 'light');
        btn.textContent = '🌙 Dark';
        localStorage.setItem('brander_theme', 'light');
      } else {
        html.setAttribute('data-theme', 'dark');
        btn.textContent = '☀️ Light';
        localStorage.setItem('brander_theme', 'dark');
      }
    }

    function runMiniDemoAnimation() {
      const cards = document.querySelectorAll('#loginWorkerGrid .worker-card');
      cards.forEach(c => {
        c.style.transform = 'scale(0.95)';
        c.style.opacity = '0.35';
      });
      cards.forEach((c, idx) => {
        setTimeout(() => {
          c.style.transform = 'scale(1)';
          c.style.opacity = '1';
          c.style.borderColor = '#FF4F00';
          setTimeout(() => { c.style.borderColor = ''; }, 500);
        }, idx * 120);
      });
    }

    function showAuthFeedback(msg, isError) {
      const box = document.getElementById('authFeedbackBox');
      if (!box) return;
      box.textContent = msg;
      box.classList.remove('hidden');
      box.style.borderColor = isError ? '#DC2626' : 'var(--cockpit-green)';
      box.style.backgroundColor = isError ? 'rgba(220,38,38,0.08)' : 'var(--cockpit-green-soft)';
    }

    function switchAuthTab(tab) {
      const tabs = ['signin', 'signup', 'forgot'];
      tabs.forEach(t => {
        const panel = document.getElementById('authPanel' + t.charAt(0).toUpperCase() + t.slice(1));
        const btn = document.getElementById('authTab' + t.charAt(0).toUpperCase() + t.slice(1));
        if (panel) panel.classList.toggle('hidden', t !== tab);
        if (btn) {
          btn.classList.toggle('btn-primary-ink', t === tab);
          btn.classList.toggle('surface-card', t !== tab);
        }
      });
      const box = document.getElementById('authFeedbackBox');
      if (box) box.classList.add('hidden');
    }

    function applyAuthenticatedSession(token, user) {
      localStorage.setItem('brander_auth_token', token);
      localStorage.setItem('brander_auth_user', JSON.stringify(user));
      const pill = document.getElementById('authUserPill');
      const lbl = document.getElementById('authUserLabel');
      if (pill && lbl && user) {
        lbl.textContent = (user.role === 'evaluator' ? '🧪 ' : '👤 ') + (user.name || user.email);
        pill.classList.remove('hidden');
        pill.classList.add('flex');
      }
    }

    async function handleSignIn(e) {
      e.preventDefault();
      const email = document.getElementById('signinEmailInput')?.value || '';
      const password = document.getElementById('signinPasswordInput')?.value || '';
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) {
          showAuthFeedback(data.error || 'Sign in failed', true);
          return false;
        }
        applyAuthenticatedSession(data.token, data.user);
        navTo(null, '/idea');
      } catch (err) {
        showAuthFeedback('Network error signing in.', true);
      }
      return false;
    }

    async function handleSignUp(e) {
      e.preventDefault();
      const name = document.getElementById('founderNameInput')?.value || '';
      const email = document.getElementById('signupEmailInput')?.value || '';
      const password = document.getElementById('signupPasswordInput')?.value || '';
      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });
        const data = await res.json();
        if (!res.ok) {
          showAuthFeedback(data.error || 'Sign up failed', true);
          return false;
        }
        applyAuthenticatedSession(data.token, data.user);
        navTo(null, '/idea');
      } catch (err) {
        showAuthFeedback('Network error creating account.', true);
      }
      return false;
    }

    async function handleDemoLogin() {
      try {
        const res = await fetch('/api/auth/demo', { method: 'POST' });
        const data = await res.json();
        if (!res.ok) {
          showAuthFeedback(data.error || 'Demo login failed', true);
          return;
        }
        applyAuthenticatedSession(data.token, data.user);
        navTo(null, '/idea');
      } catch {
        showAuthFeedback('Network error launching demo session.', true);
      }
    }

    async function handleForgotRequest(e) {
      e.preventDefault();
      const email = document.getElementById('forgotEmailInput')?.value || '';
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (!res.ok) {
          showAuthFeedback(data.error || 'Reset request failed', true);
          return false;
        }
        const msg = data.resetCode
          ? data.message + ' Your one-time code: ' + data.resetCode
          : data.message;
        showAuthFeedback(msg, false);
        if (data.resetCode) {
          const codeEl = document.getElementById('resetCodeInput');
          if (codeEl) codeEl.value = data.resetCode;
        }
      } catch {
        showAuthFeedback('Network error requesting reset code.', true);
      }
      return false;
    }

    async function handleResetPassword(e) {
      e.preventDefault();
      const email = document.getElementById('forgotEmailInput')?.value || '';
      const code = document.getElementById('resetCodeInput')?.value || '';
      const newPassword = document.getElementById('resetPasswordInput')?.value || '';
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code, newPassword })
        });
        const data = await res.json();
        if (!res.ok) {
          showAuthFeedback(data.error || 'Password reset failed', true);
          return false;
        }
        applyAuthenticatedSession(data.token, data.user);
        navTo(null, '/idea');
      } catch {
        showAuthFeedback('Network error resetting password.', true);
      }
      return false;
    }

    function handleLogout() {
      localStorage.removeItem('brander_auth_token');
      localStorage.removeItem('brander_auth_user');
      const pill = document.getElementById('authUserPill');
      if (pill) {
        pill.classList.add('hidden');
        pill.classList.remove('flex');
      }
      navTo(null, '/login');
    }

    (function boot() {
      const savedTheme = localStorage.getItem('brander_theme');
      if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggleBtn').textContent = '☀️ Light';
      }
      const savedToken = localStorage.getItem('brander_auth_token');
      const savedUserRaw = localStorage.getItem('brander_auth_user');
      if (savedToken && savedUserRaw) {
        try {
          applyAuthenticatedSession(savedToken, JSON.parse(savedUserRaw));
        } catch {}
      }
      renderRoute(window.location.pathname);
      fetchMemoryState();
      setTimeout(runMiniDemoAnimation, 250);
    })();
  </script>

  <!-- PHASE-AWARE CONCIERGE DRAWER -->
  <button onclick="toggleConciergeDrawer()" id="conciergeFab" class="btn-cockpit btn-primary-ink fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 font-mono-tech text-xs font-bold shadow-lg" style="border: 2px solid var(--accent-orange);">
    💬 BRAND CONCIERGE
  </button>

  <div id="conciergeDrawer" class="hidden fixed bottom-16 left-1/2 -translate-x-1/2 z-50 w-[410px] max-w-[92vw] surface-card shadow-2xl flex flex-col" style="border: 2px solid var(--border-strong); max-height: 76vh;">
  <div id="conciergeDrawer" class="hidden fixed top-16 right-4 z-50 w-[410px] max-w-[92vw] surface-card shadow-2xl flex flex-col" style="border: 2px solid var(--border-strong); max-height: 78vh;">
    <div class="p-3 flex items-center justify-between" style="border-bottom: 1px solid var(--border-hairline); background-color: var(--bg-subtle);">
      <div>
        <div class="font-mono-tech text-xs font-bold" style="color: var(--accent-orange);">💬 PHASE CONCIERGE (HONEST FEEDBACK)</div>
        <div class="text-[11px]" style="color: var(--ink-muted);">Critique or tweak any phase before locking</div>
      </div>
      <button onclick="toggleConciergeDrawer()" class="font-mono-tech text-xs px-2 py-1 surface-card">✕</button>
    </div>

    <div class="p-2.5 flex items-center gap-2" style="border-bottom: 1px solid var(--border-hairline);">
      <label class="font-mono-tech text-[11px] font-bold shrink-0">PHASE:</label>
      <select id="conciergePhaseSelect" onchange="resetConciergeDraft()" class="flex-1 px-2 py-1 surface-subtle text-xs font-mono-tech focus:outline-none">
        <option value="research">01 · Market &amp; City Research</option>
        <option value="visual">02 · Logo, Name &amp; Palette</option>
        <option value="domains">03 · Domain Shortlist</option>
        <option value="gtm" selected>04 · India GTM &amp; Reels</option>
        <option value="shopify">05 · Storefront &amp; Pricing</option>
        <option value="ads">06 · Performance Ads</option>
        <option value="seo">07 · SEO &amp; AI Search (GEO)</option>
      </select>
    </div>

    <div id="conciergeMessages" class="p-3 space-y-2.5 overflow-y-auto flex-1 text-xs" style="min-height: 180px;">
      <div class="p-2.5 surface-subtle">
        <div class="font-mono-tech text-[10px] font-bold mb-1" style="color: var(--accent-orange);">CONCIERGE</div>
        Ask me for honest feedback or request a targeted change (e.g., <i>"Focus on Pune and Kochi instead"</i>, <i>"Raise price to ₹499"</i>, or <i>"Make the ad hooks punchier"</i>).
      </div>
    </div>

    <div id="conciergePendingPatchBox" class="hidden mx-3 mb-2 p-2.5 surface-subtle space-y-1.5" style="border: 1.5px solid var(--accent-orange);">
      <div class="font-mono-tech text-[10px] font-bold" style="color: var(--accent-orange);">PROPOSED CHANGE</div>
      <div id="conciergePatchSummary" class="text-xs font-semibold"></div>
      <div id="conciergeTradeoffText" class="text-[11px] italic" style="color: var(--ink-secondary);"></div>
      <div class="flex items-center justify-between gap-2 pt-1">
        <span id="conciergeDownstreamList" class="font-mono-tech text-[10px]" style="color: var(--ink-muted);"></span>
        <button onclick="applyPendingConciergePatch()" id="btnApplyConcierge" class="btn-cockpit btn-primary-ink px-3 py-1 font-mono-tech text-[11px] font-bold">
          ✅ APPLY &amp; SYNC
        </button>
      </div>
    </div>

    <div class="p-2.5 flex gap-2" style="border-top: 1px solid var(--border-hairline);">
      <input id="conciergeInput" type="text" onkeydown="if(event.key==='Enter') sendConciergeMessage()" placeholder="Ask or request a change..." class="flex-1 px-2.5 py-1.5 surface-subtle text-xs focus:outline-none" />
      <button onclick="sendConciergeMessage()" id="btnSendConcierge" class="btn-cockpit btn-primary-ink px-3 py-1.5 font-mono-tech text-xs font-bold shrink-0">
        SEND
      </button>
    </div>
  </div>

  <script>
    window.__conciergeHistory = [];
    window.__pendingConciergePatch = null;

    function toggleConciergeDrawer() {
      const el = document.getElementById('conciergeDrawer');
      el.classList.toggle('hidden');
    }

    function resetConciergeDraft() {
      window.__conciergeHistory = [];
      window.__pendingConciergePatch = null;
      document.getElementById('conciergePendingPatchBox').classList.add('hidden');
    }

    function appendConciergeBubble(role, text, tradeoff) {
      const box = document.getElementById('conciergeMessages');
      const div = document.createElement('div');
      div.className = role === 'user' ? 'p-2.5 surface-card ml-6' : 'p-2.5 surface-subtle mr-4';
      div.innerHTML =
        '<div class="font-mono-tech text-[10px] font-bold mb-1" style="color:' +
        (role === 'user' ? 'var(--ink-muted)' : 'var(--accent-orange)') +
        ';">' + (role === 'user' ? 'YOU' : 'CONCIERGE') + '</div>' +
        '<div>' + text.replace(/</g, '&lt;') + '</div>' +
        (tradeoff ? '<div class="mt-1 text-[11px] italic" style="color:var(--ink-secondary);">Trade-off: ' + tradeoff.replace(/</g, '&lt;') + '</div>' : '');
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
    }

    async function sendConciergeMessage() {
      const input = document.getElementById('conciergeInput');
      const msg = input.value.trim();
      if (!msg) return;
      const phase = document.getElementById('conciergePhaseSelect').value;
      const btn = document.getElementById('btnSendConcierge');

      input.value = '';
      appendConciergeBubble('user', msg);
      window.__conciergeHistory.push({ role: 'user', content: msg });
      btn.textContent = '...';

      try {
        const res = await fetch('/api/concierge/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            namespace: activeNamespace,
            phase,
            message: msg,
            history: window.__conciergeHistory,
          }),
        });
        const data = await res.json();
        appendConciergeBubble('assistant', data.reply || 'Done.', data.honest_tradeoff);
        window.__conciergeHistory.push({ role: 'assistant', content: data.reply || '' });

        const patchBox = document.getElementById('conciergePendingPatchBox');
        if (data.proposed_patch && Object.keys(data.proposed_patch).length > 0) {
          window.__pendingConciergePatch = { phase, proposedPatch: data.proposed_patch };
          document.getElementById('conciergePatchSummary').textContent = data.patch_summary || 'Update ' + phase;
          document.getElementById('conciergeTradeoffText').textContent = data.honest_tradeoff || '';
          document.getElementById('conciergeDownstreamList').textContent =
            data.affected_downstream && data.affected_downstream.length
              ? 'Syncs: ' + data.affected_downstream.join(', ')
              : 'Local edit';
          patchBox.classList.remove('hidden');
        } else {
          window.__pendingConciergePatch = null;
          patchBox.classList.add('hidden');
        }
      } finally {
        btn.textContent = 'SEND';
      }
    }

    async function applyPendingConciergePatch() {
      if (!window.__pendingConciergePatch) return;
      const btn = document.getElementById('btnApplyConcierge');
      btn.textContent = 'SYNCING...';
      try {
        const res = await fetch('/api/concierge/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            namespace: activeNamespace,
            phase: window.__pendingConciergePatch.phase,
            proposedPatch: window.__pendingConciergePatch.proposedPatch,
          }),
        });
        const data = await res.json();
        if (data.memory) {
          latestMemory = data.memory;
          hydrateUIFromMem0();
          if (syncChannel) syncChannel.postMessage({ type: 'MEMORY_UPDATED', namespace: activeNamespace });
          appendConciergeBubble(
            'assistant',
            'Applied & synced (' + (data.synced_agents || []).join(' -> ') + '). Logged in Mem0 audit trail.'
          );
        }
        window.__pendingConciergePatch = null;
        document.getElementById('conciergePendingPatchBox').classList.add('hidden');
      } finally {
        btn.textContent = '✅ APPLY & SYNC';
      }
    }
  </script>
</body>
</html>`;
}
