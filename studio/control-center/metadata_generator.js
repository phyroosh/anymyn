/**
 * ANYMYN STUDIO — Elite YouTube Growth & Metadata Engine (Tier-1 US/UK/CA/AU)
 *
 * Generates high-CTR, curiosity-driven YouTube publishing packages across all channels:
 * - Hook-first titles strictly <= 60 chars (strongest hook front-loaded in first 50 chars)
 * - 5 distinct psychological title + thumbnail hook angles (Negativity Bias, Curiosity Gap,
 *   Extreme Specificity, Contrarian / Secret, High-Stakes Challenge)
 * - Above-the-fold (<150 char) semantic SEO + curiosity description hook
 * - Clean human-readable chapters (never raw S01_ scene IDs)
 * - Tailored comment-velocity prompt + primary US/peer-reviewed research sources
 * - Clean <=35-char US/UK search tags (zero Indian/Hinglish/regional leaks)
 * - Optional Gemini 2.5 Flash strategist (`generateProjectMetadataAI`) with deterministic
 *   fallback (`generateProjectMetadata`) and automated quality audit (`auditMetadataQuality`).
 */

const fs = require('fs');
const path = require('path');
const { ProjectMeta, ActivityLog, SeriesDAO, SeriesEpisodesDAO, ChannelsDAO } = require('./db');
const { getActiveProfile, auditText } = require('./localization_manager');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');

const MAX_TITLE_CHARS = 60;
const MOBILE_HOOK_CHARS = 50;
const MAX_TAG_CHARS = 35;
const MAX_TOTAL_TAGS_CHARS = 450;

function formatTimestamp(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Loads GEMINI_API_KEY from process.env or ROOT_DIR/.env without logging secrets.
 */
function loadGeminiApiKey() {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) {
    return process.env.GEMINI_API_KEY.trim();
  }
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return '';
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) {
        return m[1].replace(/^['"]|['"]$/g, '').trim();
      }
    }
  } catch (_) {}
  return '';
}

// Curated baseline profiles for legacy flagship slugs (all upgraded to <=60-char hook-first US/UK standard)
const TOPIC_METADATA_PROFILES = {
  'money-management-part-1': {
    recommendedTitle: "The #1 Money Skill Nobody Teaches You",
    altTitles: [
      "Why Saving What's Left Always Fails",
      "Pay Yourself First: 6.67x More Wealth",
      "Stop Saving Last (Do This on Day 1)",
      "The Day-1 Paycheck Rule That Builds Wealth"
    ],
    hookSummary: "Waiting until the end of the month to save money almost guarantees $0 left. Reversing your cashflow on payday builds 6.67x more savings automatically.",
    takeaway: "Learn how Parkinson's Law drains unallocated checking accounts—and the 20% Day-1 pay-yourself-first system that works without daily budgeting willpower.",
    engagementPrompt: "Which bill or impulse spend usually eats your paycheck first before you can save?",
    tags: [
      "pay yourself first",
      "money management skills",
      "how to save money",
      "reverse budgeting",
      "personal finance tips",
      "financial literacy",
      "budgeting for beginners",
      "money habits",
      "save money fast",
      "wealth building"
    ],
    hashtags: ["#PersonalFinance", "#MoneyManagement", "#PayYourselfFirst", "#FinancialLiteracy"],
    sources: [
      "C. Northcote Parkinson: Parkinson's Law and Other Studies in Administration (1957)",
      "Richard H. Thaler: Mental Accounting Matters (Journal of Behavioral Decision Making, 1999)",
      "Brigitte C. Madrian & Dennis F. Shea: The Power of Suggestion (Quarterly Journal of Economics, 2001)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice. Always consult a certified financial planner or registered financial advisor before making major financial decisions."
  },
  'the-salary-trap': {
    recommendedTitle: "Why a Higher Salary Won't Make You Rich",
    altTitles: [
      "The Salary Trap Keeping Earners Broke",
      "Why a $10,000 Raise Leaves $0 Saved",
      "Stop Upgrading Your Life After a Raise",
      "How Lifestyle Creep Steals Every Pay Bump"
    ],
    hookSummary: "Most people think a higher salary fixes financial stress—yet millions get a $10,000 raise and still end the year with zero extra savings.",
    takeaway: "See how lifestyle inflation silently turns pay raises into permanent monthly bills, and how the 50/50 raise rule locks in real net worth growth.",
    engagementPrompt: "What was the first thing you upgraded after your last raise—and was it worth it?",
    tags: [
      "lifestyle creep",
      "salary trap",
      "personal finance",
      "how to save money",
      "lifestyle inflation",
      "budgeting tips",
      "financial literacy",
      "wealth building",
      "money habits",
      "save your raise"
    ],
    hashtags: ["#PersonalFinance", "#LifestyleCreep", "#MoneyHabits", "#FinancialLiteracy"],
    sources: [
      "U.S. Bureau of Labor Statistics (BLS) Consumer Expenditure Survey",
      "Kahneman & Deaton: High income improves evaluation of life but not emotional well-being (PNAS)",
      "Federal Reserve Survey of Consumer Finances (SCF)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice."
  },
  'the-invisible-cost-v5': {
    recommendedTitle: "The Invisible Tax Eating Your Savings",
    altTitles: [
      "Why $100k in Cash Loses Half Its Value",
      "What Idle Bank Cash Really Costs You",
      "Stop Leaving Wealth in 0.4% Savings",
      "The Silent Cash Leak Nobody Warns About"
    ],
    hookSummary: "Money sitting in a traditional savings account never shows a minus sign—yet inflation quietly erases its real buying power every single year.",
    takeaway: "Understand how inflation compounds against idle cash and why high-yield savings and index funds protect long-term purchasing power.",
    engagementPrompt: "Do you keep your emergency fund in a regular bank or a high-yield savings account?",
    tags: [
      "inflation explained",
      "purchasing power",
      "hidden cost of cash",
      "high yield savings",
      "personal finance",
      "investing for beginners",
      "financial literacy",
      "wealth preservation",
      "beating inflation"
    ],
    hashtags: ["#Inflation", "#PersonalFinance", "#Investing", "#FinancialLiteracy"],
    sources: [
      "U.S. Bureau of Labor Statistics (BLS) Consumer Price Index (CPI)",
      "Federal Reserve Bank of St. Louis (FRED): Historical Purchasing Power of the U.S. Dollar",
      "Federal Open Market Committee (FOMC) Long-Run Inflation Framework"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice."
  },
  'money-management-part-5': {
    recommendedTitle: "Why Cash in the Bank Silently Loses Value",
    altTitles: [
      "How $500/Mo Becomes $100k Automatically",
      "Stop Picking Stocks (Use This Basket)",
      "The Index Fund Engine Explained Simply",
      "What Happens If You Only Save Cash"
    ],
    hookSummary: "Keeping extra cash in a standard bank account feels safe—but after your emergency fund is full, idle cash loses buying power to inflation every year.",
    takeaway: "See why 90% of active stock pickers trail the market and how automating $500 a month into a low-cost S&P 500 index fund compounds past $100,000 in 10 years.",
    engagementPrompt: "Are you Team Index Funds or do you still prefer picking individual stocks?",
    tags: [
      "index funds",
      "s&p 500 investing",
      "compound interest",
      "investing for beginners",
      "how to invest money",
      "personal finance tips",
      "financial literacy",
      "wealth building",
      "passive investing",
      "money management"
    ],
    hashtags: ["#IndexFunds", "#CompoundInterest", "#PersonalFinance", "#Investing"],
    sources: [
      "S&P Dow Jones Indices: SPIVA U.S. Scorecard (15-Year Active vs. Passive Outperformance)",
      "Federal Reserve Economic Data (FRED): Historical CPI vs. M2 Money Supply",
      "John C. Bogle: The Little Book of Common Sense Investing (2017)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only and does not constitute individual financial or investment advice."
  },
  'the-invisible-cost-v2': {
    recommendedTitle: "Why Safe Bank Cash Slowly Loses Value",
    altTitles: [
      "The Hidden Tax on Your Savings Account",
      "How Inflation Cuts Cash Buying Power in Half"
    ],
    hookSummary: "Leaving cash in a standard checking or savings account keeps the number steady—but rising living costs quietly cut what that money buys.",
    takeaway: "Learn how inflation erodes uninvested cash over a decade and how productive assets preserve real purchasing power.",
    engagementPrompt: "What everyday item has jumped the most in price where you live?",
    tags: ["inflation explained", "purchasing power", "cost of living", "personal finance", "financial literacy", "savings account", "money education"],
    hashtags: ["#Inflation", "#PersonalFinance", "#FinancialLiteracy"],
    sources: ["U.S. Bureau of Labor Statistics (BLS) Consumer Price Index", "Principles of Macroeconomics"],
    disclaimer: "Educational content only. Not financial or investment advice."
  },
  'the-invisible-cost': {
    recommendedTitle: "What Happens to Cash Over 10 Years",
    altTitles: [
      "The Invisible Cost of Holding Idle Cash",
      "Why Saving Cash Isn't Building Wealth"
    ],
    hookSummary: "Uninvested cash loses real value every year without ever showing a negative balance on your monthly bank statement.",
    takeaway: "A clear visual breakdown of inflation and why long-term wealth requires assets that outpace rising prices.",
    engagementPrompt: "What's one money lesson you wish school had taught you earlier?",
    tags: ["inflation explained", "purchasing power", "personal finance", "investing for beginners", "money tips"],
    hashtags: ["#Inflation", "#PersonalFinance", "#Investing"],
    sources: ["Federal Reserve Economic Data (FRED)", "U.S. Bureau of Labor Statistics (BLS)"],
    disclaimer: "Educational content only. Not financial or investment advice."
  },
  'the-compound-effect': {
    recommendedTitle: "Why Starting 5 Years Earlier Beats 2x Cash",
    altTitles: [
      "The Compound Interest Secret Nobody Explains",
      "How Patient Money Multiplies Exponentially"
    ],
    hookSummary: "Compound interest looks painfully slow in year one—until time turns tiny monthly deposits into exponential wealth growth.",
    takeaway: "Discover the math behind compounding, why starting early beats investing twice as much later, and how consistency wins.",
    engagementPrompt: "If you could go back 5 years, what money habit would you start immediately?",
    tags: ["compound interest", "compound effect", "investing early", "long term investing", "financial freedom", "wealth building", "s&p 500", "investing for beginners"],
    hashtags: ["#CompoundInterest", "#Investing", "#PersonalFinance", "#WealthBuilding"],
    sources: [
      "Standard Exponential Growth Formula: A = P(1 + r/n)^(nt)",
      "Historical S&P 500 Total Return Index (1926–2025)"
    ],
    disclaimer: "Educational content only. Past performance does not guarantee future results. Not individual investment advice."
  }
};

/**
 * Strip internal production format qualifiers (Long-Form, Short-Form, 16:9, 9:16, #Shorts, trailing emojis)
 * so public YouTube titles, descriptions, tags, and hashtags read naturally.
 */
function stripFormatQualifiers(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/\(\s*(?:long[- ]?form|short[- ]?form|16:9|9:16|widescreen|vertical)(?:\s+edition)?\s*\)/gi, '')
    .replace(/\[\s*(?:long[- ]?form|short[- ]?form|16:9|9:16|widescreen|vertical)(?:\s+edition)?\s*\]/gi, '')
    .replace(/(?:^|[\s—–|-])(?:long[- ]?form|short[- ]?form)(?:\s+edition)?(?=$|[\s—–|:-])/gi, ' ')
    .replace(/#shorts\b/gi, '')
    .replace(/\s*[—–-]\s*$/g, '')
    .replace(/^\s*[—–-]\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Cleanly trims a title to <= maxLen characters on a word boundary without mid-word truncation.
 */
function clampHookTitle(raw, maxLen = MAX_TITLE_CHARS) {
  let text = stripFormatQualifiers(String(raw || ''))
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!text) return '';
  if (text.length <= maxLen) return text;

  // First try dropping a trailing parenthetical sub-clause
  const noParen = text.replace(/\s*\([^)]*\)\s*$/g, '').trim();
  if (noParen && noParen.length <= maxLen) return noParen;

  // Next try dropping a trailing colon/dash clause if the first half is still punchy (>= 24 chars)
  const firstClause = text.split(/\s*[—–:]\s*/)[0].trim();
  if (firstClause.length >= 24 && firstClause.length <= maxLen) return firstClause;

  // Trim on word boundary
  const slice = text.slice(0, maxLen).trim();
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace >= 20 ? slice.slice(0, lastSpace) : slice;
  return trimmed.replace(/[:\-—–,;]+$/, '').trim();
}

/**
 * Builds a hook-first, <=60-char YouTube title.
 * NEVER front-loads "Series Title — Part N:" ahead of the curiosity hook!
 */
function buildSeriesAwareTitle(seriesTitle, partNumber, episodeTitle, options = {}) {
  const cleanSeries = stripFormatQualifiers(seriesTitle) || String(seriesTitle || '').trim();
  const cleanEp = stripFormatQualifiers(episodeTitle);
  const maxLen = options.maxLength || MAX_TITLE_CHARS;

  // Strip leading "Series — Part N:" if someone accidentally stored it in episodeTitle
  let hookCandidate = cleanEp
    .replace(/^(?:money management skills you need to know|learn money like a baby|the hidden rules of how life actually works)\s*[—–:-]*\s*part\s*\d+\s*[:—–-]*\s*/i, '')
    .replace(/^part\s*\d+\s*[:—–-]\s*/i, '')
    .trim();

  if (!hookCandidate || /^part\s*\d+$/i.test(hookCandidate)) {
    const fallbackSeed = stripFormatQualifiers(options.hook || options.centralTopic || cleanSeries);
    hookCandidate = fallbackSeed.split(/[.!?]/)[0].trim() || `${cleanSeries} (Part ${partNumber})`;
  }

  // If the episode title has a clever metaphor prefix like "The Fake-Sale Trick: Why '50% Off'...",
  // prefer the universal human hook first when the combined string exceeds 60 chars.
  if (hookCandidate.length > maxLen && hookCandidate.includes(':')) {
    const parts = hookCandidate.split(':').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const second = parts.slice(1).join(': ').trim();
      const first = parts[0].trim();
      if (second.length >= 24 && second.length <= maxLen) {
        hookCandidate = second;
      } else if (`${second} (${first})`.length <= maxLen) {
        hookCandidate = `${second} (${first})`;
      }
    }
  }

  let finalTitle = clampHookTitle(hookCandidate, maxLen);

  // Only append "(Part N)" when explicitly requested AND it preserves the <=60 char budget
  if (options.includePartSuffix && partNumber && !/\bpart\s*\d+\b/i.test(finalTitle)) {
    const withPart = `${finalTitle} (Part ${partNumber})`;
    if (withPart.length <= maxLen) {
      finalTitle = withPart;
    }
  }

  return finalTitle || clampHookTitle(`${cleanSeries} (Part ${partNumber})`, maxLen);
}

/**
 * Extracts key phrases/numbers from project text for deterministic fallback title angles.
 */
function distillSubjectPhrase(episodeTitle, centralTopic, slug) {
  const raw = stripFormatQualifiers(episodeTitle || centralTopic || slug.replace(/-/g, ' '))
    .replace(/\([^)]*\)/g, '')
    .replace(/^(?:the\s+)?[^:]{3,32}:\s+/i, '')
    .replace(/^(?:why|how|the|a|an)\s+/i, '')
    .trim();
  const words = raw.split(/\s+/).filter(Boolean).slice(0, 5);
  return words.join(' ').replace(/[?!.,;:()]+$/, '');
}

/**
 * Generates 5 distinct psychological title + non-overlapping thumbnail hook concepts (<=60 chars each).
 */
function generateTitleAngles({
  episodeTitle,
  centralTopic,
  hook,
  takeaway,
  seriesTitle,
  partNumber,
  niche,
  slug,
  isLongform
}) {
  const primaryTitle = buildSeriesAwareTitle(seriesTitle, partNumber, episodeTitle, {
    hook,
    centralTopic,
    maxLength: MAX_TITLE_CHARS
  });
  const subject = distillSubjectPhrase(episodeTitle, centralTopic, slug) || 'This Mistake';
  const shortSubject = subject.split(/\s+/).slice(0, 4).join(' ');
  const firstNumberMatch = `${hook || ''} ${takeaway || ''} ${centralTopic || ''}`.match(/(\$[\d,.]+(?:[KkMm])?|\d+(?:\.\d+)?%|\d+x)/);
  const statToken = firstNumberMatch ? firstNumberMatch[1] : (niche === 'finance' ? '$10,000' : '5x');

  // Extract a short, distinct 2-4 word thumbnail hook that doesn't echo the primary title
  const rawThumb = niche === 'finance'
    ? ['HIDDEN MONEY LEAK', 'THE $0 TRAP', 'STOP DOING THIS', 'THE REAL MATH']
    : ['BRAIN GLITCH', 'HIDDEN RULE', 'STOP THIS HABIT', 'THE 5X EFFECT'];

  const candidates = [
    {
      angle: 'Curiosity Gap',
      title: primaryTitle,
      thumbnailHook: rawThumb[0],
      rationale: 'Front-loads the core paradox inside the first 50 characters so mobile and Shorts feeds cannot truncate the hook.'
    },
    {
      angle: 'Negativity Bias',
      title: clampHookTitle(`The Silent Trap Behind ${shortSubject}`, MAX_TITLE_CHARS),
      thumbnailHook: niche === 'finance' ? 'COSTS YOU THOUSANDS' : 'QUIETLY DRAINING YOU',
      rationale: 'Triggers US/UK loss aversion—viewers click faster to protect money, time, or focus than to gain an abstract tip.'
    },
    {
      angle: 'Extreme Specificity',
      title: clampHookTitle(`How ${shortSubject} Costs You ${statToken}`, MAX_TITLE_CHARS),
      thumbnailHook: `${statToken.toUpperCase()} MISTAKE`,
      rationale: 'Anchors an abstract lesson to a concrete number, signaling real evidence rather than generic advice.'
    },
    {
      angle: 'Contrarian / Secret',
      title: clampHookTitle(`Stop Guessing About ${shortSubject}`, MAX_TITLE_CHARS),
      thumbnailHook: 'YOU WERE LIED TO',
      rationale: 'Pattern-interrupts conventional wisdom in US/UK browse feeds with an anti-guru, myth-busting frame.'
    },
    {
      angle: 'High-Stakes Challenge',
      title: clampHookTitle(
        isLongform
          ? `The ${shortSubject} Rule Nobody Told You`
          : `Fix ${shortSubject} in 60 Seconds`,
        MAX_TITLE_CHARS
      ),
      thumbnailHook: isLongform ? '4 HIDDEN RULES' : '1 SIMPLE RULE',
      rationale: 'Combines immediate utility with a clear low-friction payoff promise to lift both browse CTR and stayed-to-watch.'
    }
  ];

  // Deduplicate titles cleanly while keeping all 5 slots unique
  const seen = new Set();
  const deduped = candidates.map((item, idx) => {
    let t = item.title;
    if (!t || seen.has(t.toLowerCase())) {
      const backups = [
        `Why ${shortSubject} Quietly Backfires`,
        `What Nobody Tells You About ${shortSubject}`,
        `The Hidden Math of ${shortSubject}`,
        `The Truth About ${shortSubject}`,
        `How ${shortSubject} Actually Works`
      ];
      t = clampHookTitle(backups[idx % backups.length], MAX_TITLE_CHARS);
    }
    seen.add(t.toLowerCase());
    return {
      angle: item.angle,
      title: t,
      charCount: t.length,
      thumbnailHook: item.thumbnailHook,
      rationale: item.rationale
    };
  });

  return deduped;
}

/**
 * Extracts real cited primary sources from videos/<slug>/research/research_notes.md.
 */
function extractSourcesFromProject(projectDir, fallbackLabel) {
  const researchPath = path.join(projectDir, 'research', 'research_notes.md');
  if (!fs.existsSync(researchPath)) {
    return fallbackLabel ? [fallbackLabel] : [];
  }

  try {
    const raw = fs.readFileSync(researchPath, 'utf8');
    const sources = [];
    for (const line of raw.split(/\r?\n/)) {
      // Match numbered source headers like: 1. **U.S. Bureau of Labor Statistics (BLS)...**
      // or bullet source citations like: - **Norton, Mochon & Ariely (2012), ...:**
      const m = line.match(/^\s*(?:\d+\.|-|\*)\s+\*\*([^*]{8,140})\*\*/);
      if (m) {
        const cleaned = m[1].replace(/:$/, '').trim();
        // Skip internal section headings or table labels
        if (/^(?:intended viewer|everyday intuition|hidden misconception|kid-world|single playground|swipe-away|boundary caveat|origami|ikea storage)/i.test(cleaned)) {
          continue;
        }
        if (/bureau|federal|fdic|irs|sec|cfpb|s&p|treasury|fred|journal|university|apa|nih|cdc|pnas|vanguard|ftc|et al|\(\d{4}\)/i.test(cleaned)) {
          sources.push(cleaned);
        }
      }
    }
    if (sources.length > 0) {
      return Array.from(new Set(sources)).slice(0, 5);
    }
  } catch (_) {}

  return fallbackLabel ? [fallbackLabel] : [];
}

/**
 * Cleans an internal scene name into a natural viewer-facing YouTube Chapter title.
 */
function humanizeChapterLabel(rawName, idx) {
  let title = String(rawName || `Part ${idx + 1}`);
  title = title
    .replace(/^Beat\s*\d+\s*[—–:-]*\s*/i, '')
    .replace(/^Scene\s*\d+\s*[—–:-]*\s*/i, '')
    .replace(/^S\d+[_\s-]+/i, '')
    .replace(/_/g, ' ')
    .replace(/\b(?:Hook|Intro|Finale|Outro|Pivot)\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!title) return `Part ${idx + 1}`;
  return title;
}

/**
 * Extracts accurate, clean YouTube chapters from project files.
 * For long-form videos with many micro-scenes (>8), collapses into 4-8 natural chapters.
 */
function extractChaptersFromProject(projectDir, options = {}) {
  const sceneTimingPath = path.join(projectDir, 'audio', 'scene_timing.json');
  if (fs.existsSync(sceneTimingPath)) {
    try {
      const timingData = JSON.parse(fs.readFileSync(sceneTimingPath, 'utf8'));
      const scenesList = Array.isArray(timingData)
        ? timingData
        : (timingData && Array.isArray(timingData.scenes) ? timingData.scenes : []);
      const defaultFps = (timingData && !Array.isArray(timingData) && timingData.video_frame_rate) || 60;

      if (scenesList.length > 0) {
        const rawChapters = scenesList.map((scene, idx) => {
          const fpsVal = scene.fps || defaultFps;
          const sec = typeof scene.start_sec === 'number'
            ? scene.start_sec
            : (scene.start_frame ? scene.start_frame / fpsVal : 0);
          return {
            time: formatTimestamp(sec),
            title: humanizeChapterLabel(scene.chapterTitle || scene.name || `Part ${idx + 1}`, idx),
            rawName: scene.name || '',
            sec
          };
        });

        const lastSec = rawChapters[rawChapters.length - 1]?.sec || 0;
        const isLongform = options.isLongform || lastSec > 120;

        if (isLongform && rawChapters.length > 8) {
          // Prefer explicit Rule / Chapter / Bucket markers if present
          const major = rawChapters.filter((ch, i) =>
            i === 0 || /^(?:rule|chapter|bucket|step|part)\s*\d+/i.test(ch.title)
          );
          if (major.length >= 3 && major.length <= 8) {
            return major.map(({ time, title, sec }) => ({ time, title, sec }));
          }
          // Otherwise pick evenly spaced chapters at least 25s apart
          const grouped = [rawChapters[0]];
          for (let i = 1; i < rawChapters.length; i++) {
            const prev = grouped[grouped.length - 1];
            if (rawChapters[i].sec - prev.sec >= 25 && grouped.length < 7) {
              grouped.push(rawChapters[i]);
            }
          }
          return grouped.map(({ time, title, sec }) => ({ time, title, sec }));
        }

        // For Shorts, keep concise distinct beats (max 5) so description stays clean
        if (!isLongform && rawChapters.length > 5) {
          const picked = [rawChapters[0]];
          for (let i = 1; i < rawChapters.length; i++) {
            const prev = picked[picked.length - 1];
            if (rawChapters[i].sec - prev.sec >= 12 && picked.length < 5) {
              picked.push(rawChapters[i]);
            }
          }
          return picked.map(({ time, title, sec }) => ({ time, title, sec }));
        }

        return rawChapters.map(({ time, title, sec }) => ({ time, title, sec }));
      }
    } catch (err) {
      console.warn(`[Metadata Gen] Failed to parse ${sceneTimingPath}:`, err.message);
    }
  }

  return [
    { time: "00:00", title: "The Hook", sec: 0 },
    { time: "00:15", title: "Why It Happens", sec: 15 },
    { time: "00:35", title: "The Real Math", sec: 35 },
    { time: "00:50", title: "What To Do Instead", sec: 50 }
  ];
}

/**
 * Builds clean, short (<=35 char), US/UK high-intent search tags.
 * Never dumps long central_topic sentences or Indian/legacy tags.
 */
function buildCleanTags({ rawCandidates = [], fallbackTags = [], isLongform = false }) {
  const bannedTagPatterns = [
    /\bindia\b/i,
    /\brupee/i,
    /\blakh/i,
    /\bcrore/i,
    /\bjudy insights\b/i,
    /\blong[- ]?form\b/i,
    /\bshort[- ]?form\b/i,
    /\bpart\s*\d+\b/i
  ];

  const cleaned = [];
  const seen = new Set();
  let totalChars = 0;

  for (const raw of [...rawCandidates, ...fallbackTags]) {
    if (!raw || typeof raw !== 'string') continue;
    // Split accidentally concatenated topic clauses on colons/commas/semicolons
    const fragments = raw.split(/[,;]+/).map(s => s.trim()).filter(Boolean);
    for (let frag of fragments) {
      frag = stripFormatQualifiers(frag)
        .replace(/\([^)]*\)/g, '')
        .replace(/[():!?."']/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .toLowerCase();
      if (!frag || frag.length < 3 || frag.length > MAX_TAG_CHARS) continue;
      if (isLongform && frag === 'shorts') continue;
      if (bannedTagPatterns.some(rx => rx.test(frag))) continue;
      if (seen.has(frag)) continue;
      if (totalChars + frag.length + 2 > MAX_TOTAL_TAGS_CHARS) break;
      seen.add(frag);
      cleaned.push(frag);
      totalChars += frag.length + 2;
      if (cleaned.length >= 14) break;
    }
    if (cleaned.length >= 14) break;
  }

  return cleaned;
}

/**
 * Builds a tailored comment-velocity prompt based on channel niche and topic.
 */
function buildEngagementPrompt({ niche, centralTopic, cleanEpTitle }) {
  const topic = stripFormatQualifiers(cleanEpTitle || centralTopic || '').toLowerCase();
  if (niche === 'finance') {
    if (/tax|refund|irs|w-4|401|roth|hsa/i.test(topic)) {
      return "Quick question: Did you ever think a huge tax refund was free bonus money, or did you learn the W-4 trick early?";
    }
    if (/debt|credit|car|loan|bnpl|sale|50%/i.test(topic)) {
      return "Quick question: What's the sneakiest money trap you've spotted at checkout or on a loan offer?";
    }
    return "Quick question: What's one money rule you wish someone explained to you before your very first paycheck?";
  }
  if (niche === 'self_improvement') {
    return "Quick question: Which mental trap hits you harder—overthinking an unfinished task, or getting pulled in by your phone?";
  }
  return "Quick question: What surprised you most about how this works—and what should we break down next?";
}

/**
 * Generates the algorithmic YouTube description:
 * 1. Above-the-fold hook (<=150 chars ideally, curiosity + primary keyword)
 * 2. Value / SEO body
 * 3. Engagement comment-bait question
 * 4. Series continuity + Timestamps
 * 5. Primary research sources + Disclaimer + Targeted Hashtags
 */
function buildDescription({
  hookSummary,
  takeaway,
  engagementPrompt,
  chapters,
  sources,
  disclaimer,
  hashtags,
  seriesContext
}) {
  const lines = [];

  // 1. Above-the-fold curiosity + semantic SEO hook
  lines.push(stripFormatQualifiers(hookSummary));
  lines.push('');

  // 2. Semantic SEO context & viewer payoff
  lines.push(stripFormatQualifiers(takeaway));
  lines.push('');

  // 3. Comment-velocity prompt
  if (engagementPrompt) {
    lines.push(`💬 ${engagementPrompt}`);
    lines.push('');
  }

  // 4. Series context (kept OUT of the title, cleanly placed in description)
  if (seriesContext) {
    lines.push(`SERIES: ${seriesContext.seriesTitle} — Part ${seriesContext.partNumber}`);
    if (seriesContext.previousEpisode) {
      const prev = seriesContext.previousEpisode;
      const prevLink = prev.youtube_video_id ? ` (https://youtu.be/${prev.youtube_video_id})` : '';
      lines.push(`Previous Episode (Part ${prev.part_number}): ${prev.episode_title}${prevLink}`);
    }
    if (seriesContext.nextTeaser) {
      lines.push(`Up Next: ${seriesContext.nextTeaser}`);
    }
    lines.push('');
  }

  // 5. Clean timestamps
  if (chapters && chapters.length > 0) {
    lines.push('TIMESTAMPS:');
    chapters.forEach(ch => {
      lines.push(`${ch.time} ${ch.title}`);
    });
    lines.push('');
  }

  // 6. Primary Research Sources
  if (sources && sources.length > 0) {
    lines.push('RESEARCH & DATA SOURCES:');
    sources.forEach(src => {
      lines.push(`• ${src}`);
    });
    lines.push('');
  }

  // 7. Educational Disclaimer
  lines.push('DISCLAIMER:');
  lines.push(disclaimer || "This video is produced for educational and informational purposes only.");
  lines.push('');

  // 8. Clean Hashtags (max 5)
  if (hashtags && hashtags.length > 0) {
    lines.push(hashtags.slice(0, 5).join(' '));
  }

  return lines.join('\n');
}

/**
 * Deterministic metadata quality auditor enforcing Tier-1 US/UK CTR & SEO standards.
 */
function auditMetadataQuality(payload, options = {}) {
  const issues = [];
  const warnings = [];
  const title = String(payload?.title || payload?.recommendedTitle || '').trim();
  const description = String(payload?.description || '').trim();
  const tags = Array.isArray(payload?.tags) ? payload.tags : [];
  const chapters = Array.isArray(payload?.chapters) ? payload.chapters : [];
  const titleAngles = Array.isArray(payload?.titleAngles) ? payload.titleAngles : [];

  if (!title) {
    issues.push('Title is empty.');
  } else {
    if (title.length > MAX_TITLE_CHARS) {
      issues.push(`Title exceeds ${MAX_TITLE_CHARS} chars (${title.length} chars) — risks mobile truncation.`);
    } else if (title.length > 55) {
      warnings.push(`Title is ${title.length} chars (target <=55 chars for optimal mobile feed visibility).`);
    }
    if (/^(?:money management skills you need to know|learn money like a baby|the hidden rules of how life actually works)\s*[—–:-]*\s*part\s*\d+/i.test(title)) {
      issues.push('Title front-loads a generic series label ahead of the curiosity hook.');
    }
    if (/#shorts\b|long[- ]?form|short[- ]?form|16:9|9:16/i.test(title)) {
      issues.push('Title contains forbidden #Shorts or internal format qualifiers.');
    }
  }

  const first150 = description.split(/\r?\n/)[0] || '';
  if (first150.length < 30) {
    issues.push('Description opening line is too short for semantic indexing.');
  }
  if (/in this breakdown, we examine|most people struggle with this because/i.test(description)) {
    warnings.push('Description contains repetitive boilerplate phrasing.');
  }
  if (!/\?/.test(description)) {
    warnings.push('Description lacks an engagement question to boost early comment velocity.');
  }

  const oversizeTags = tags.filter(t => String(t).length > MAX_TAG_CHARS);
  if (oversizeTags.length > 0) {
    issues.push(`Oversize sentence-style tag(s) detected (>35 chars): ${oversizeTags.join(' | ')}`);
  }
  if (tags.length < 5) {
    warnings.push(`Only ${tags.length} tags provided (recommend 8–14 clean US/UK search tags).`);
  }

  const noisyChapters = chapters.filter(c => /^S\d+_/i.test(String(c.title || '')));
  if (noisyChapters.length > 0) {
    issues.push('Chapters expose internal Remotion scene prefixes (S01_...).');
  }

  if (titleAngles.length < 5 && !options.allowLegacyAngles) {
    warnings.push(`Only ${titleAngles.length}/5 psychological title+thumbnail angles present.`);
  }

  const locAudit = auditText(`${title}\n${description}\n${tags.join(', ')}`);
  if (!locAudit.passed) {
    for (const err of locAudit.errors) {
      issues.push(`Localization leak: ${err.message}`);
    }
  }

  return {
    passed: issues.length === 0,
    score: Math.max(0, 100 - issues.length * 20 - warnings.length * 5),
    issues,
    warnings,
    metrics: {
      titleLength: title.length,
      aboveFoldLength: first150.length,
      tagsCount: tags.length,
      chaptersCount: chapters.length,
      anglesCount: titleAngles.length
    }
  };
}

/**
 * Reads optional episode context (script, research, retention) from disk.
 */
function loadProjectContextDocs(projectDir) {
  const readSafe = (rel, maxChars = 6000) => {
    const p = path.join(projectDir, rel);
    if (!fs.existsSync(p)) return '';
    try {
      return fs.readFileSync(p, 'utf8').slice(0, maxChars);
    } catch (_) {
      return '';
    }
  };
  return {
    script: readSafe(path.join('script', 'script.md'), 6000),
    research: readSafe(path.join('research', 'research_notes.md'), 3500),
    retention: readSafe('retention_map.md', 2500)
  };
}

/**
 * Resolves channel, series, format, and deterministic baseline metadata for a project.
 */
function buildBaseMetadataContext(slug, options = {}) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) {
    throw new Error(`Project directory not found: ${projectDir}`);
  }

  const metadataPath = path.join(projectDir, 'youtube_metadata.json');
  const stage = options.stage || 'STAGE_B_FINAL';
  const force = !!options.force;

  if (fs.existsSync(metadataPath) && !force) {
    try {
      const existing = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
      if (existing.isApproved) {
        throw new Error(`Metadata for "${slug}" is already approved. Pass force=true to regenerate.`);
      }
      if (existing.isEditedByHuman) {
        throw new Error(`Metadata for "${slug}" contains manual human edits. Pass force=true to overwrite.`);
      }
    } catch (err) {
      if (err.message.includes('already approved') || err.message.includes('manual human edits')) {
        throw err;
      }
    }
  }

  const episodeRow = SeriesEpisodesDAO.getByProjectSlug(slug);
  const seriesRow = episodeRow ? SeriesDAO.get(episodeRow.series_id) : null;
  const existingDbMeta = ProjectMeta.get(slug);
  const resolvedChannelKey = existingDbMeta?.channel_key || seriesRow?.channel_key || options.channelKey || 'anymyn-finance';
  const channelRow = ChannelsDAO.get(resolvedChannelKey) || ChannelsDAO.getDefault();

  let channelDefaultTags = [];
  let channelDefaultHashtags = [];
  try { channelDefaultTags = JSON.parse(channelRow?.default_tags_json || '[]'); } catch (_) {}
  try { channelDefaultHashtags = JSON.parse(channelRow?.default_hashtags_json || '[]'); } catch (_) {}

  const channelNiche = channelRow?.niche || 'general';
  const channelDisclaimer = channelRow?.disclaimer_text || 'This video is produced for educational and informational purposes only.';
  const channelSourcesLabel = channelRow?.default_sources_label || 'Verified Primary Research & Published Literature';

  // Detect longform (16:9 widescreen / >120s) vs short (9:16 vertical)
  let isLongform = options.format === 'longform';
  if (!isLongform) {
    const manifestPath = path.join(projectDir, 'production_manifest.json');
    if (fs.existsSync(manifestPath)) {
      try {
        const mf = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        if (mf.format === 'longform' || mf.aspectRatio === '16:9' || mf.aspectRatio === '16x9') {
          isLongform = true;
        }
      } catch (_) {}
    }
  }

  const rawChapters = extractChaptersFromProject(projectDir, { isLongform });
  if (!isLongform && rawChapters.length > 0) {
    const lastSec = rawChapters[rawChapters.length - 1]?.sec || 0;
    if (lastSec > 120) isLongform = true;
  }
  const chapters = extractChaptersFromProject(projectDir, { isLongform });

  const channelCategory = channelRow?.default_category_id || '27';
  const channelTagHandle = channelRow?.name ? `#${channelRow.name.replace(/[^a-zA-Z0-9]/g, '')}` : (isLongform ? '#Explained' : '#Shorts');

  let seriesContext = null;
  if (episodeRow && seriesRow) {
    const publicSeriesTitle = stripFormatQualifiers(seriesRow.canonical_title) || seriesRow.canonical_title;
    const allSeriesEps = SeriesEpisodesDAO.getBySeries(seriesRow.id);
    const prevEp = allSeriesEps
      .filter(e => e.part_number < episodeRow.part_number)
      .sort((a, b) => b.part_number - a.part_number)[0] || null;
    const nextEp = allSeriesEps
      .filter(e => e.part_number > episodeRow.part_number)
      .sort((a, b) => a.part_number - b.part_number)[0] || null;

    seriesContext = {
      seriesId: seriesRow.id,
      seriesSlug: seriesRow.slug,
      seriesTitle: publicSeriesTitle,
      episodeId: episodeRow.id,
      partNumber: episodeRow.part_number,
      youtubePlaylistId: episodeRow.youtube_playlist_id || seriesRow.youtube_playlist_id || null,
      previousEpisode: prevEp ? {
        ...prevEp,
        episode_title: stripFormatQualifiers(prevEp.episode_title) || prevEp.episode_title
      } : null,
      nextTeaser: nextEp
        ? `Part ${nextEp.part_number}: ${stripFormatQualifiers(nextEp.episode_title) || nextEp.episode_title}`
        : (options.nextTeaser || `Part ${episodeRow.part_number + 1} in the ${publicSeriesTitle} series`)
    };
  }

  return {
    slug,
    projectDir,
    metadataPath,
    stage,
    episodeRow,
    seriesRow,
    resolvedChannelKey,
    channelRow,
    channelDefaultTags,
    channelDefaultHashtags,
    channelNiche,
    channelDisclaimer,
    channelSourcesLabel,
    channelCategory,
    channelTagHandle,
    isLongform,
    chapters,
    seriesContext
  };
}

/**
 * Persists a generated metadata payload to disk and SQLite.
 */
function persistMetadataPayload(ctx, profile) {
  const {
    slug,
    metadataPath,
    stage,
    episodeRow,
    seriesRow,
    resolvedChannelKey,
    channelRow,
    channelCategory,
    chapters,
    seriesContext
  } = ctx;

  const description = buildDescription({
    hookSummary: profile.hookSummary,
    takeaway: profile.takeaway,
    engagementPrompt: profile.engagementPrompt,
    chapters,
    sources: profile.sources,
    disclaimer: profile.disclaimer,
    hashtags: profile.hashtags,
    seriesContext
  });

  const now = new Date().toISOString();
  const activeProfile = getActiveProfile();
  const effectiveLang = (seriesRow && seriesRow.language) || activeProfile.language || "en";
  const effectiveAudioLang = channelRow?.tts_language || activeProfile.narrationVoice?.locale || activeProfile.languageLocale || "en-US";
  const effectiveTargetMarket = (seriesRow && seriesRow.target_market) || activeProfile.targetMarket || "United States";
  const effectiveCurrency = (seriesRow && seriesRow.currency) || activeProfile.currency || "USD";
  const effectiveProfileId = (seriesRow && seriesRow.localization_profile) || channelRow?.localization_profile || activeProfile.id || "usa";

  const cleanRecTitle = clampHookTitle(profile.recommendedTitle, MAX_TITLE_CHARS);
  const cleanAlts = Array.from(new Set(
    (profile.altTitles || []).map(t => clampHookTitle(t, MAX_TITLE_CHARS)).filter(t => t && t !== cleanRecTitle)
  )).slice(0, 4);

  const metadataPayload = {
    slug,
    channelKey: resolvedChannelKey,
    version: "2.0",
    stage,
    status: "ai_generated",
    isApproved: false,
    isEditedByHuman: false,
    generatedAt: now,
    updatedAt: now,
    title: cleanRecTitle,
    recommendedTitle: cleanRecTitle,
    alternativeTitles: cleanAlts,
    titleAngles: profile.titleAngles || [],
    thumbnailHook: profile.thumbnailHook || (profile.titleAngles?.[0]?.thumbnailHook || ''),
    engagementPrompt: profile.engagementPrompt || '',
    description,
    chapters,
    tags: profile.tags,
    category: channelCategory,
    language: effectiveLang,
    defaultLanguage: effectiveLang,
    defaultAudioLanguage: effectiveAudioLang,
    targetMarket: effectiveTargetMarket,
    currency: effectiveCurrency,
    localizationProfile: effectiveProfileId,
    hashtags: profile.hashtags,
    sources: profile.sources,
    disclaimer: profile.disclaimer,
    isSynthetic: true,
    generatorMode: profile.generatorMode || 'deterministic_v2',
    ...(seriesContext ? {
      series: {
        seriesId: seriesContext.seriesId,
        seriesSlug: seriesContext.seriesSlug,
        seriesTitle: seriesContext.seriesTitle,
        episodeId: seriesContext.episodeId,
        partNumber: seriesContext.partNumber,
        youtubePlaylistId: seriesContext.youtubePlaylistId
      }
    } : {})
  };

  metadataPayload.qualityAudit = auditMetadataQuality(metadataPayload);

  if (!metadataPayload.qualityAudit.passed) {
    console.warn(`[Metadata Generator] Quality warnings/issues for "${slug}":`, metadataPayload.qualityAudit.issues);
  }

  fs.writeFileSync(metadataPath, JSON.stringify(metadataPayload, null, 2), 'utf8');

  ProjectMeta.save(slug, {
    channel_key: resolvedChannelKey,
    youtube_title: metadataPayload.title,
    youtube_description: metadataPayload.description,
    tags: metadataPayload.tags.join(', '),
    category_id: metadataPayload.category,
    default_language: metadataPayload.language,
    localization_profile: effectiveProfileId,
    target_market: effectiveTargetMarket,
    currency: effectiveCurrency,
    language_locale: effectiveAudioLang,
    is_synthetic_media: 1,
    metadata_status: 'ai_generated',
    ai_metadata_raw: JSON.stringify(metadataPayload),
    is_approved: 0,
    is_edited: 0,
    ...(seriesContext ? {
      series_id: seriesContext.seriesId,
      episode_id: seriesContext.episodeId,
      part_number: seriesContext.partNumber
    } : {})
  });

  if (episodeRow) {
    SeriesEpisodesDAO.update(episodeRow.id, {
      youtube_metadata_path: path.relative(ROOT_DIR, metadataPath).replace(/\\/g, '/')
    });
  }

  ActivityLog.add(
    'METADATA_GENERATED',
    slug,
    'AI YouTube Metadata Generated',
    `Generated Tier-1 US/UK publishing package: "${metadataPayload.title}" (${chapters.length} chapters, score ${metadataPayload.qualityAudit.score}/100)`
  );

  return metadataPayload;
}

/**
 * Builds deterministic upgraded profile for a project.
 */
function buildDeterministicProfile(ctx) {
  const {
    slug,
    projectDir,
    episodeRow,
    seriesRow,
    channelDefaultTags,
    channelDefaultHashtags,
    channelNiche,
    channelDisclaimer,
    channelSourcesLabel,
    channelTagHandle,
    isLongform,
    seriesContext
  } = ctx;

  const isFinance = channelNiche === 'finance';
  const fallbackTags = channelDefaultTags.length > 0
    ? (isLongform ? channelDefaultTags.filter(t => String(t).toLowerCase() !== 'shorts') : channelDefaultTags)
    : (isFinance
      ? ["personal finance", "financial literacy", "money management", "investing for beginners"]
      : [channelNiche.replace(/_/g, ' '), "psychology facts", "self improvement", "mental models"]);

  const rawHashtags = channelDefaultHashtags.length > 0
    ? channelDefaultHashtags
    : (isFinance ? ["#PersonalFinance", "#MoneyManagement", "#FinancialLiteracy"] : [`#${channelNiche.replace(/[^a-zA-Z0-9]/g, '') || 'Education'}`, channelTagHandle]);
  const fallbackHashtags = (isLongform
    ? rawHashtags.filter(h => String(h).toLowerCase() !== '#shorts')
    : rawHashtags).slice(0, 4);

  const realSources = extractSourcesFromProject(projectDir, channelSourcesLabel);

  const legacyProfile = TOPIC_METADATA_PROFILES[slug];
  if (legacyProfile) {
    const angles = generateTitleAngles({
      episodeTitle: legacyProfile.recommendedTitle,
      centralTopic: legacyProfile.takeaway,
      hook: legacyProfile.hookSummary,
      takeaway: legacyProfile.takeaway,
      seriesTitle: seriesContext?.seriesTitle,
      partNumber: seriesContext?.partNumber,
      niche: channelNiche,
      slug,
      isLongform
    });
    angles[0].title = clampHookTitle(legacyProfile.recommendedTitle, MAX_TITLE_CHARS);
    angles[0].charCount = angles[0].title.length;
    return {
      ...legacyProfile,
      titleAngles: angles,
      thumbnailHook: angles[0].thumbnailHook,
      tags: buildCleanTags({ rawCandidates: legacyProfile.tags, fallbackTags, isLongform }),
      sources: realSources.length > 0 && realSources[0] !== channelSourcesLabel ? realSources : legacyProfile.sources,
      generatorMode: 'deterministic_v2'
    };
  }

  if (episodeRow && seriesRow) {
    const publicSeriesTitle = seriesContext.seriesTitle;
    const cleanEpTitle = stripFormatQualifiers(episodeRow.episode_title) || episodeRow.episode_title;
    const angles = generateTitleAngles({
      episodeTitle: cleanEpTitle,
      centralTopic: episodeRow.central_topic,
      hook: episodeRow.hook,
      takeaway: episodeRow.main_takeaway,
      seriesTitle: publicSeriesTitle,
      partNumber: episodeRow.part_number,
      niche: channelNiche,
      slug,
      isLongform
    });

    const recTitle = angles[0].title;
    const altTitles = angles.slice(1).map(a => a.title);

    // Extract clean topic keywords from episode title & topic_covered without dumping full sentences
    const topicPhrases = [];
    if (episodeRow.topics_covered_json) {
      try {
        const tc = JSON.parse(episodeRow.topics_covered_json);
        if (Array.isArray(tc)) topicPhrases.push(...tc);
      } catch (_) {}
    }
    const shortEpTag = distillSubjectPhrase(cleanEpTitle, episodeRow.central_topic, slug);
    const cleanHook = stripFormatQualifiers(episodeRow.hook || episodeRow.episode_summary || '').trim();
    const hookSummary = cleanHook
      ? (cleanHook.length > 165 ? `${cleanHook.slice(0, 160).replace(/\s+\S*$/, '')}...` : cleanHook)
      : `${cleanEpTitle} — explained clearly so anyone can understand how it impacts your everyday decisions.`;

    const takeaway = stripFormatQualifiers(
      episodeRow.main_takeaway || `Discover the real mechanics behind ${shortEpTag || cleanEpTitle} and the simple rule you can apply right away.`
    );

    const engagementPrompt = buildEngagementPrompt({
      niche: channelNiche,
      centralTopic: episodeRow.central_topic,
      cleanEpTitle
    });

    return {
      recommendedTitle: recTitle,
      altTitles,
      titleAngles: angles,
      thumbnailHook: angles[0].thumbnailHook,
      hookSummary,
      takeaway,
      engagementPrompt,
      tags: buildCleanTags({
        rawCandidates: [shortEpTag, ...topicPhrases, publicSeriesTitle],
        fallbackTags,
        isLongform
      }),
      hashtags: fallbackHashtags,
      sources: realSources,
      disclaimer: channelDisclaimer,
      generatorMode: 'deterministic_v2'
    };
  }

  // Standalone project fallback
  const readable = stripFormatQualifiers(slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
  const angles = generateTitleAngles({
    episodeTitle: readable,
    centralTopic: readable,
    hook: '',
    takeaway: '',
    niche: channelNiche,
    slug,
    isLongform
  });

  return {
    recommendedTitle: angles[0].title,
    altTitles: angles.slice(1).map(a => a.title),
    titleAngles: angles,
    thumbnailHook: angles[0].thumbnailHook,
    hookSummary: `Why ${readable.toLowerCase()} works completely differently than most people think—and what happens when you miss the hidden rule.`,
    takeaway: `A clear, evidence-backed breakdown of ${readable.toLowerCase()} with one practical rule you can use today.`,
    engagementPrompt: buildEngagementPrompt({ niche: channelNiche, centralTopic: readable, cleanEpTitle: readable }),
    tags: buildCleanTags({ rawCandidates: [slug.replace(/-/g, ' ')], fallbackTags, isLongform }),
    hashtags: fallbackHashtags,
    sources: realSources,
    disclaimer: channelDisclaimer,
    generatorMode: 'deterministic_v2'
  };
}

/**
 * Synchronous deterministic metadata generator (safe for synchronous tests and offline runs).
 */
function generateProjectMetadata(slug, options = {}) {
  const ctx = buildBaseMetadataContext(slug, options);
  const profile = buildDeterministicProfile(ctx);
  return persistMetadataPayload(ctx, profile);
}

/**
 * Elite Async AI Metadata Strategist powered by Gemini 2.5 Flash.
 * Uses full episode script, research notes, channel niche, and Tier-1 US/UK/CA/AU
 * browse/suggested engineering rules, with automatic deterministic fallback.
 */
async function generateProjectMetadataAI(slug, options = {}) {
  const ctx = buildBaseMetadataContext(slug, options);
  const fallbackProfile = buildDeterministicProfile(ctx);

  if (options.useAI === false) {
    return persistMetadataPayload(ctx, fallbackProfile);
  }

  const apiKey = loadGeminiApiKey();
  if (!apiKey || typeof fetch !== 'function') {
    return persistMetadataPayload(ctx, fallbackProfile);
  }

  const docs = loadProjectContextDocs(ctx.projectDir);
  if (!docs.script && !docs.research && !ctx.episodeRow) {
    return persistMetadataPayload(ctx, fallbackProfile);
  }

  const channelName = ctx.channelRow?.name || ctx.resolvedChannelKey;
  const formatLabel = ctx.isLongform ? 'Long-Form 16:9 YouTube Video' : 'YouTube Shorts (9:16 Vertical)';
  const prompt = `You are an elite YouTube Growth Strategist & Metadata Engineer optimizing strictly for Tier-1 Western English-speaking audiences (USA, UK, Canada, Australia).

NEGATIVE CONSTRAINTS (CRITICAL):
- ZERO Indian cultural references, Hinglish phrasing, rupees, lakhs, crores, or India-specific tags.
- Strictly American English spelling and idioms (en-US).
- NEVER put internal format labels ("Long-Form", "Short-Form", "16:9", "9:16", "#Shorts") in any title or hashtag.
- NEVER front-load a series name like "Learn Money Like a Baby — Part 1:" or "Money Management Skills You Need to Know — Part 11:" at the start of any title! Put the strongest curiosity hook FIRST inside the first 50 characters.
- Every title MUST be strictly <= 60 characters (target 42–55 chars).
- Thumbnail hooks MUST be 2–4 punchy ALL-CAPS words that complement (NEVER repeat) the title words.
- Tags MUST be 10–14 concise US/UK search keyword phrases (2–4 words each, strictly <= 35 characters per tag). Never output full sentences as tags.

CHANNEL & EPISODE CONTEXT:
- Channel: ${channelName} (niche: ${ctx.channelNiche})
- Format: ${formatLabel}
- Slug: ${slug}
- Series: ${ctx.seriesContext ? `${ctx.seriesContext.seriesTitle} (Part ${ctx.seriesContext.partNumber})` : 'Standalone'}
- Episode Title Seed: ${ctx.episodeRow?.episode_title || slug}
- Central Topic: ${ctx.episodeRow?.central_topic || ''}
- Script Excerpt:\n${docs.script || '(none)'}
- Research Notes:\n${docs.research || '(none)'}

Return ONLY valid JSON matching this exact schema:
{
  "titleAngles": [
    {
      "angle": "Negativity Bias" | "Curiosity Gap" | "Extreme Specificity" | "Contrarian / Secret" | "High-Stakes Challenge",
      "title": "string (strictly <= 60 chars, hook front-loaded in first 50 chars)",
      "thumbnailHook": "2-4 WORDS ALL CAPS (zero overlap with title)",
      "rationale": "1 sentence explaining why this triggers US/UK browse or Shorts retention"
    }
  ],
  "recommendedIndex": 0,
  "aboveFoldHook": "string (110-145 chars max: curiosity gap + 1-2 primary US/UK search keywords, no robotic 'In this breakdown' filler)",
  "seoSummary": "string (1-2 sentences weaving secondary US/UK semantic keywords naturally)",
  "engagementPrompt": "string (1 crisp question viewers want to answer in comments)",
  "tags": ["10 to 14 short US/UK search keyword phrases, each <= 35 chars"],
  "hashtags": ["3 to 4 clean hashtags, no #Shorts on long-form, no long series-name hashtags"]
}`;

  try {
    const modelsToTry = options.models || ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
    let data = null;
    let usedModel = null;
    let lastErr = null;

    for (const modelId of modelsToTry) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), options.timeoutMs || 45000);
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
      try {
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.7
            }
          }),
          signal: controller.signal
        });
        clearTimeout(timer);
        if (!resp.ok) {
          lastErr = new Error(`Gemini API HTTP ${resp.status} (${modelId})`);
          continue;
        }
        data = await resp.json();
        usedModel = modelId;
        break;
      } catch (fetchErr) {
        clearTimeout(timer);
        lastErr = fetchErr;
      }
    }

    if (!data) {
      throw lastErr || new Error('All Gemini models failed');
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Empty Gemini response');
    const parsed = JSON.parse(rawText);

    const rawAngles = Array.isArray(parsed.titleAngles) ? parsed.titleAngles : [];
    const cleanAngles = rawAngles
      .filter(a => a && a.title)
      .map(a => {
        const cleanTitle = clampHookTitle(a.title, MAX_TITLE_CHARS);
        return {
          angle: String(a.angle || 'Curiosity Gap'),
          title: cleanTitle,
          charCount: cleanTitle.length,
          thumbnailHook: stripFormatQualifiers(String(a.thumbnailHook || '')).toUpperCase().split(/\s+/).slice(0, 4).join(' '),
          rationale: String(a.rationale || '').trim()
        };
      })
      .filter(a => a.title.length >= 16);

    if (cleanAngles.length < 3) {
      throw new Error('Insufficient valid title angles returned by AI');
    }

    // Pad to 5 angles from fallback if needed
    for (const fb of fallbackProfile.titleAngles) {
      if (cleanAngles.length >= 5) break;
      if (!cleanAngles.some(a => a.title.toLowerCase() === fb.title.toLowerCase())) {
        cleanAngles.push(fb);
      }
    }

    const recIdx = Number.isInteger(parsed.recommendedIndex) && cleanAngles[parsed.recommendedIndex]
      ? parsed.recommendedIndex
      : 0;
    const rec = cleanAngles[recIdx];
    const alts = cleanAngles.filter((_, i) => i !== recIdx).map(a => a.title);

    const aiTags = buildCleanTags({
      rawCandidates: Array.isArray(parsed.tags) ? parsed.tags : [],
      fallbackTags: fallbackProfile.tags,
      isLongform: ctx.isLongform
    });

    const aiHashtags = (Array.isArray(parsed.hashtags) ? parsed.hashtags : fallbackProfile.hashtags)
      .map(h => stripFormatQualifiers(String(h || '')).replace(/\s+/g, ''))
      .filter(h => /^#[a-zA-Z0-9_]{2,26}$/.test(h))
      .filter(h => !(ctx.isLongform && h.toLowerCase() === '#shorts'))
      .slice(0, 4);

    const aiHook = stripFormatQualifiers(String(parsed.aboveFoldHook || '')).trim();
    const aiSummary = stripFormatQualifiers(String(parsed.seoSummary || '')).trim();
    const aiQuestion = stripFormatQualifiers(String(parsed.engagementPrompt || '')).trim();

    // Localization safety gate on AI output
    const locCheck = auditText(`${rec.title} ${aiHook} ${aiSummary} ${aiTags.join(' ')}`);
    if (!locCheck.passed) {
      throw new Error(`AI output failed localization check: ${locCheck.errors.map(e => e.message).join('; ')}`);
    }

    const aiProfile = {
      recommendedTitle: rec.title,
      altTitles: alts,
      titleAngles: cleanAngles.slice(0, 5),
      thumbnailHook: rec.thumbnailHook || fallbackProfile.thumbnailHook,
      hookSummary: aiHook.length >= 40 ? aiHook : fallbackProfile.hookSummary,
      takeaway: aiSummary.length >= 40 ? aiSummary : fallbackProfile.takeaway,
      engagementPrompt: aiQuestion.includes('?') ? aiQuestion : fallbackProfile.engagementPrompt,
      tags: aiTags.length >= 6 ? aiTags : fallbackProfile.tags,
      hashtags: aiHashtags.length >= 2 ? aiHashtags : fallbackProfile.hashtags,
      sources: fallbackProfile.sources,
      disclaimer: fallbackProfile.disclaimer,
      generatorMode: `${(usedModel || 'gemini').replace(/[^a-z0-9]/gi, '_')}_v2`
    };

    return persistMetadataPayload(ctx, aiProfile);
  } catch (err) {
    console.warn(`[Metadata AI] Falling back to deterministic engine for "${slug}": ${err.message}`);
    return persistMetadataPayload(ctx, fallbackProfile);
  }
}

/**
 * Generates metadata for all discovered video projects.
 */
function generateAllMetadata(force = false) {
  if (!fs.existsSync(VIDEOS_DIR)) return [];
  const entries = fs.readdirSync(VIDEOS_DIR);
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(VIDEOS_DIR, entry);
    if (fs.statSync(fullPath).isDirectory()) {
      try {
        const meta = generateProjectMetadata(entry, { force });
        results.push({ slug: entry, success: true, title: meta.title });
      } catch (err) {
        results.push({ slug: entry, success: false, error: err.message });
      }
    }
  }

  return results;
}

module.exports = {
  generateProjectMetadata,
  generateProjectMetadataAI,
  generateAllMetadata,
  extractChaptersFromProject,
  extractSourcesFromProject,
  buildDescription,
  stripFormatQualifiers,
  clampHookTitle,
  buildSeriesAwareTitle,
  generateTitleAngles,
  buildCleanTags,
  auditMetadataQuality,
  TOPIC_METADATA_PROFILES
};

// If run directly from CLI
if (require.main === module) {
  (async () => {
    const args = process.argv.slice(2);
    const force = args.includes('--force');
    const noLlm = args.includes('--no-llm');
    const auditOnly = args.includes('--audit');
    const positional = args.filter(a => !a.startsWith('--'));
    const slug = positional[0];

    if (auditOnly && slug) {
      const metaPath = path.join(VIDEOS_DIR, slug, 'youtube_metadata.json');
      if (!fs.existsSync(metaPath)) {
        console.error(`Metadata file not found: ${metaPath}`);
        process.exit(1);
      }
      const existing = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      const audit = auditMetadataQuality(existing, { allowLegacyAngles: false });
      console.log(JSON.stringify({ slug, ...audit }, null, 2));
      process.exit(audit.passed ? 0 : 1);
    }

    if (!slug || args.includes('--all')) {
      console.log(`Generating YouTube metadata for all projects (force: ${force})...`);
      const results = generateAllMetadata(force);
      console.table(results);
    } else {
      console.log(`Generating Tier-1 YouTube metadata for "${slug}" (force: ${force}, ai: ${!noLlm})...`);
      try {
        const meta = await generateProjectMetadataAI(slug, { force, useAI: !noLlm });
        console.log(`\n✓ Generated YouTube Metadata Package for ${slug} [${meta.generatorMode}]:`);
        console.log(`Title (${meta.title.length}/60): ${meta.title}`);
        console.log(`Thumbnail Hook: ${meta.thumbnailHook}`);
        console.log(`Quality Audit: ${meta.qualityAudit?.passed ? 'PASS' : 'WARN'} (${meta.qualityAudit?.score}/100)`);
        console.log(`Chapters: ${meta.chapters.length}`);
        console.log(`Tags (${meta.tags.length}): ${meta.tags.join(', ')}`);
        console.log(`Deliverable written to: videos/${slug}/youtube_metadata.json`);
      } catch (err) {
        console.error(`✗ Error: ${err.message}`);
        process.exit(1);
      }
    }
  })();
}
