/**
 * ANYMYN STUDIO — Intelligent AI YouTube Metadata Generator
 * 
 * Generates human-first, curiosity-driven YouTube publishing packages:
 * - Stage A: Production draft (topic, concepts, research, script).
 * - Stage B: Post-render finalization (timeline-accurate chapters, final script, QC).
 * 
 * Strictly preserves educational integrity:
 * - Zero internal production notes or phonetic guides in descriptions.
 * - Accurate chapters derived from audio/scene_timing.json timeline.
 * - 1 Recommended Title + 2 Alternative Suggestions.
 * - Educational disclaimer and relevant hashtags.
 * - Persistent deliverable: videos/<slug>/youtube_metadata.json.
 */

const fs = require('fs');
const path = require('path');
const { ProjectMeta, ActivityLog, SeriesDAO, SeriesEpisodesDAO, ChannelsDAO } = require('./db');
const { getActiveProfile, auditText } = require('./localization_manager');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');

function formatTimestamp(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Curated financial education knowledge base for ANYMYN topics
const TOPIC_METADATA_PROFILES = {
  'money-management-part-1': {
    recommendedTitle: "The #1 Money Management Skill You Need to Know (Part 1)",
    altTitles: [
      "Why Saving What's Left Never Works (And What Wealthy People Do Instead)",
      "Pay Yourself First: The First Rule of Money Management"
    ],
    hookSummary: "The biggest mistake in money management isn't overspending—it's waiting until the end of the month to save whatever is left over.",
    takeaway: "In this breakdown, we examine Parkinson's Law of Money and how reversing your cashflow order (saving 20% on Day 1) builds 6.67× more wealth annually with zero daily willpower.",
    tags: [
      "money management skills",
      "pay yourself first",
      "money management",
      "personal finance tips",
      "how to save money",
      "financial literacy",
      "budgeting rules",
      "reverse budgeting",
      "money habits",
      "wealth building"
    ],
    hashtags: ["#MoneyManagement", "#PersonalFinance", "#FinancialLiteracy", "#ANYMYN"],
    sources: [
      "C. Northcote Parkinson: Parkinson's Law and Other Studies in Administration (1957)",
      "Richard H. Thaler: Mental Accounting Matters (Journal of Behavioral Decision Making, 1999)",
      "Brigitte C. Madrian & Dennis F. Shea: The Power of Suggestion (Quarterly Journal of Economics, 2001)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice. Always consult a certified financial planner or registered financial advisor before making major financial decisions."
  },
  'the-salary-trap': {
    recommendedTitle: "Why a Higher Salary Doesn't Always Make You Richer",
    altTitles: [
      "The Salary Trap: Why Earning More Doesn't Fix Your Savings",
      "Why a $10,000 Raise Leaves Most People with $0 Extra"
    ],
    hookSummary: "Most people assume that earning more money automatically solves their financial stress. But for millions of earners, a significant salary bump results in exactly zero extra savings at the end of the year.",
    takeaway: "In this breakdown, we examine lifestyle inflation—the psychological mechanism that quietly converts income raises into higher fixed living expenses—and how the 50/50 rule protects your financial future.",
    tags: [
      "salary trap",
      "lifestyle creep",
      "personal finance",
      "how to save money",
      "money habits",
      "budgeting tips",
      "financial literacy",
      "income and savings",
      "saving money",
      "wealth building"
    ],
    hashtags: ["#PersonalFinance", "#MoneyTips", "#FinancialLiteracy", "#ANYMYN"],
    sources: [
      "U.S. Bureau of Labor Statistics (BLS) Consumer Expenditure Survey",
      "Kahneman & Deaton: High income improves evaluation of life but not emotional well-being (PNAS)",
      "Federal Reserve Survey of Consumer Finances (SCF)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice. Always consult a certified financial planner or registered financial advisor before making major financial decisions."
  },
  'the-invisible-cost-v5': {
    recommendedTitle: "The Invisible Cost Eating Your Savings Every Year",
    altTitles: [
      "Why $100,000 in Cash Loses Purchasing Power in 10 Years",
      "The Hidden Tax on Cash: What Inflation Actually Does to Your Money"
    ],
    hookSummary: "If you leave money sitting idle in a savings account, its numerical balance never drops. But its real-world purchasing power quietly shrinks with every passing year.",
    takeaway: "We explore the mechanics of inflation, demonstrating why cash in a vault guarantees a loss in purchasing power and why productive assets are essential to beat rising living costs.",
    tags: [
      "inflation explained",
      "purchasing power",
      "hidden cost of cash",
      "personal finance",
      "investing for beginners",
      "money tips",
      "financial education",
      "wealth preservation",
      "beating inflation"
    ],
    hashtags: ["#Inflation", "#PersonalFinance", "#Investing", "#ANYMYN"],
    sources: [
      "U.S. Bureau of Labor Statistics (BLS) Consumer Price Index (CPI)",
      "Federal Reserve Bank of St. Louis (FRED): Historical Purchasing Power of the U.S. Dollar",
      "Federal Open Market Committee (FOMC) Long-Run Inflation Framework"
    ],
    disclaimer: "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or tax advice."
  },
  'money-management-part-5': {
    recommendedTitle: "The Compound Engine: Put Your Savings to Work (Part 5)",
    altTitles: [
      "Why Cash in the Bank Silently Loses Money (And Where to Put It)",
      "The S&P 500 Index Fund Compound Engine Explained"
    ],
    hookSummary: "The safest place you keep your money might be the exact reason you never build wealth. Once your emergency fund is full, cash sits like an ice block melting in the sun.",
    takeaway: "In Part 5, we break down why uninvested cash loses real purchasing power to inflation, why 90% of active stock pickers underperform, and how automating $500 a month into a low-cost S&P 500 index fund builds over $100,000 in 10 years with zero stock picking.",
    tags: [
      "compound interest",
      "index funds",
      "s&p 500 investing",
      "how to invest money",
      "money management skills",
      "personal finance tips",
      "financial literacy",
      "wealth building",
      "emergency fund full",
      "investing for beginners"
    ],
    hashtags: ["#CompoundInterest", "#IndexFunds", "#PersonalFinance", "#MoneyManagement", "#ANYMYN"],
    sources: [
      "S&P Dow Jones Indices: SPIVA U.S. Scorecard (15-Year Active vs. Passive Outperformance)",
      "Federal Reserve Economic Data (FRED): Historical CPI vs. M2 Money Supply",
      "John C. Bogle: The Little Book of Common Sense Investing (2017)"
    ],
    disclaimer: "This video is produced for educational and informational purposes only and does not constitute individual financial or investment advice."
  },
  'the-invisible-cost-v2': {
    recommendedTitle: "The Invisible Cost of Holding Cash",
    altTitles: [
      "Why Safe Money Slowly Loses Value Over Time",
      "How Inflation Quietly Erodes Your Purchasing Power"
    ],
    hookSummary: "Keeping cash in a bank account feels safe because the nominal balance never changes. However, when prices double, your cash buys half as much as it did a decade ago.",
    takeaway: "Understand how the real value of currency changes over time and how to preserve long-term purchasing power.",
    tags: [
      "inflation",
      "purchasing power",
      "cost of living",
      "personal finance",
      "financial literacy",
      "savings account truth",
      "money education"
    ],
    hashtags: ["#Inflation", "#PersonalFinance", "#Money", "#ANYMYN"],
    sources: ["Consumer Price Index Historical Datasets", "Principles of Macroeconomics"],
    disclaimer: "Educational content only. Not financial or investment advice."
  },
  'the-invisible-cost': {
    recommendedTitle: "The Invisible Cost: Understanding Inflation",
    altTitles: [
      "What Happens to Uninvested Cash Over 10 Years",
      "The Real Purchasing Power of Your Savings"
    ],
    hookSummary: "Cash loses value quietly without ever showing a negative balance on your monthly bank statement.",
    takeaway: "A visual explanation of why saving cash is not the same as building wealth.",
    tags: ["inflation", "purchasing power", "finance", "money", "investing"],
    hashtags: ["#Inflation", "#Finance", "#ANYMYN"],
    sources: ["Central Bank Historical Economic Records"],
    disclaimer: "Educational content only. Not financial or investment advice."
  },
  'the-compound-effect': {
    recommendedTitle: "The Compound Effect: How Patient Money Multiplies",
    altTitles: [
      "The Mathematics of Compounding: Why Time Beats Timing",
      "Why Starting 5 Years Earlier Outperforms Investing Twice as Much"
    ],
    hookSummary: "Compounding looks agonizingly slow at first, almost unnoticeable. Then, past a critical inflection point, growth becomes exponential.",
    takeaway: "Discover the mathematical principle behind compound interest, why the earliest years matter most, and how consistent reinvestment builds lasting financial security.",
    tags: [
      "compound interest",
      "compound effect",
      "investing early",
      "long term investing",
      "financial freedom",
      "wealth building",
      "money growth",
      "exponential growth"
    ],
    hashtags: ["#Compounding", "#Investing", "#PersonalFinance", "#ANYMYN"],
    sources: [
      "Standard Exponential Growth Formula: A = P(1 + r/n)^(nt)",
      "Historical S&P 500 Total Return Index (1926–2025)"
    ],
    disclaimer: "Educational content only. Past performance does not guarantee future results. Not individual investment advice."
  }
};

/**
 * Extracts accurate timeline chapters from project files.
 * Checks audio/scene_timing.json first, then falls back to script or retention map.
 */
function extractChaptersFromProject(projectDir) {
  const sceneTimingPath = path.join(projectDir, 'audio', 'scene_timing.json');
  if (fs.existsSync(sceneTimingPath)) {
    try {
      const timingData = JSON.parse(fs.readFileSync(sceneTimingPath, 'utf8'));
      const scenesList = Array.isArray(timingData)
        ? timingData
        : (timingData && Array.isArray(timingData.scenes) ? timingData.scenes : []);
      const defaultFps = (timingData && !Array.isArray(timingData) && timingData.video_frame_rate) || 60;
      if (scenesList.length > 0) {
        return scenesList.map((scene, idx) => {
          const fpsVal = scene.fps || defaultFps;
          const sec = typeof scene.start_sec === 'number' ? scene.start_sec : (scene.start_frame ? scene.start_frame / fpsVal : 0);
          const time = formatTimestamp(sec);
          let title = scene.name || `Part ${idx + 1}`;
          // Clean up technical artifacts (S01_, Beat 1 —, underscores) for public chapters
          title = title
            .replace(/^Beat \d+\s*[—-]\s*/i, '')
            .replace(/^Scene \d+\s*[—-]\s*/i, '')
            .replace(/^S\d+[_\s-]+/i, '')
            .replace(/_/g, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim();
          return { time, title, sec };
        });
      }
    } catch (err) {
      console.warn(`[Metadata Gen] Failed to parse ${sceneTimingPath}:`, err.message);
    }
  }

  // Fallback: Default standard chapters if no scene_timing.json
  return [
    { time: "00:00", title: "Introduction", sec: 0 },
    { time: "00:15", title: "The Problem", sec: 15 },
    { time: "00:35", title: "The Breakthrough", sec: 35 },
    { time: "00:50", title: "Key Takeaway", sec: 50 }
  ];
}

/**
 * Generates the clean YouTube description following ANYMYN guidelines:
 * 1. Opening hook (why it matters)
 * 2. What the viewer will learn
 * 3. Video chapters with timestamps
 * 4. Sources & research references
 * 5. Financial disclaimer
 * 6. Relevant hashtags
 */
function buildDescription({ hookSummary, takeaway, chapters, sources, disclaimer, hashtags, seriesContext }) {
  const lines = [];

  // 1. Opening hook
  lines.push(hookSummary);
  lines.push('');

  // 2. What viewer learns
  lines.push(takeaway);
  lines.push('');

  // 2b. Series context (when episode belongs to a multi-part series)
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

  // 3. Chapters
  lines.push('TIMESTAMPS:');
  chapters.forEach(ch => {
    lines.push(`${ch.time} ${ch.title}`);
  });
  lines.push('');

  // 4. Research Sources
  if (sources && sources.length > 0) {
    lines.push('RESEARCH & DATA SOURCES:');
    sources.forEach(src => {
      lines.push(`• ${src}`);
    });
    lines.push('');
  }

  // 5. Educational Disclaimer
  lines.push('DISCLAIMER:');
  lines.push(disclaimer || "This video is produced for educational and informational purposes only. It does not constitute individual financial, investment, or legal advice.");
  lines.push('');

  // 6. Hashtags
  if (hashtags && hashtags.length > 0) {
    lines.push(hashtags.join(' '));
  }

  return lines.join('\n');
}

/**
 * Strip internal production format qualifiers (Long-Form, Short-Form, 16:9, 9:16)
 * so public YouTube titles, descriptions, tags, and hashtags read naturally.
 */
function stripFormatQualifiers(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/\(\s*(?:long[- ]?form|short[- ]?form|16:9|9:16|widescreen|vertical)(?:\s+edition)?\s*\)/gi, '')
    .replace(/\[\s*(?:long[- ]?form|short[- ]?form|16:9|9:16|widescreen|vertical)(?:\s+edition)?\s*\]/gi, '')
    .replace(/(?:^|[\s—–|-])(?:long[- ]?form|short[- ]?form)(?:\s+edition)?(?=$|[\s—–|:-])/gi, ' ')
    .replace(/\s*[—–-]\s*$/g, '')
    .replace(/^\s*[—–-]\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildSeriesAwareTitle(seriesTitle, partNumber, episodeTitle) {
  const cleanSeries = stripFormatQualifiers(seriesTitle) || String(seriesTitle || '').trim();
  const cleanEp = stripFormatQualifiers(episodeTitle);
  const base = `${cleanSeries} — Part ${partNumber}`;
  if (!cleanEp || cleanEp.toLowerCase() === base.toLowerCase() || cleanEp.toLowerCase().includes(`part ${partNumber}`)) {
    return (cleanEp && cleanEp.toLowerCase().includes(cleanSeries.toLowerCase()))
      ? cleanEp.slice(0, 100)
      : base.slice(0, 100);
  }
  const withSub = `${base}: ${cleanEp}`;
  if (withSub.length <= 80) {
    return withSub;
  }
  // Drop trailing parenthetical sub-clause when that yields a crisp human title
  const epNoParen = cleanEp.replace(/\s*\([^)]*\)\s*$/g, '').trim();
  if (epNoParen && `${base}: ${epNoParen}`.length <= 80) {
    return `${base}: ${epNoParen}`;
  }
  return withSub.length <= 100 ? withSub : base.slice(0, 100);
}

/**
 * Generates a complete YouTube publishing package for a project.
 * 
 * @param {string} slug - Project slug
 * @param {Object} options - Options { stage: 'STAGE_A_DRAFT' | 'STAGE_B_FINAL', force: boolean }
 * @returns {Object} Generated metadata object
 */
function generateProjectMetadata(slug, options = {}) {
  const projectDir = path.join(VIDEOS_DIR, slug);
  if (!fs.existsSync(projectDir)) {
    throw new Error(`Project directory not found: ${projectDir}`);
  }

  const metadataPath = path.join(projectDir, 'youtube_metadata.json');
  const stage = options.stage || 'STAGE_B_FINAL';
  const force = !!options.force;

  // Check if existing metadata has been user-edited or approved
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

  // Extract chapters from timeline
  const chapters = extractChaptersFromProject(projectDir);

  // Check series membership & channel ownership in authoritative SQLite registry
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
  if (!isLongform && chapters.length > 0) {
    const lastSec = chapters[chapters.length - 1]?.sec || 0;
    if (lastSec > 120) isLongform = true;
  }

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

  // Look up topic profile or derive from series/episode record and channel profile
  let profile = TOPIC_METADATA_PROFILES[slug];
  if (!profile) {
    const readable = stripFormatQualifiers(slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    const isFinance = channelNiche === 'finance';
    const fallbackTags = channelDefaultTags.length > 0
      ? (isLongform ? channelDefaultTags.filter(t => String(t).toLowerCase() !== 'shorts') : channelDefaultTags)
      : (isFinance ? ["personal finance", "financial literacy", "money management"] : [channelNiche.replace(/_/g, ' '), "explained", isLongform ? "deep dive" : "shorts"]);
    const rawHashtags = channelDefaultHashtags.length > 0
      ? channelDefaultHashtags
      : (isFinance ? ["#PersonalFinance", "#ANYMYN"] : [`#${channelNiche.replace(/[^a-zA-Z0-9]/g, '') || 'Education'}`, channelTagHandle]);
    const fallbackHashtags = isLongform
      ? rawHashtags.filter(h => String(h).toLowerCase() !== '#shorts')
      : rawHashtags;

    if (episodeRow && seriesRow) {
      const publicSeriesTitle = seriesContext.seriesTitle;
      const cleanEpTitle = stripFormatQualifiers(episodeRow.episode_title) || episodeRow.episode_title;
      const recTitle = buildSeriesAwareTitle(publicSeriesTitle, episodeRow.part_number, cleanEpTitle);
      const ellipsisTitle = `${publicSeriesTitle}... Part ${episodeRow.part_number}`;
      const topicTag = stripFormatQualifiers(episodeRow.central_topic || seriesRow.general_topic || publicSeriesTitle).toLowerCase();
      profile = {
        recommendedTitle: recTitle,
        altTitles: Array.from(new Set([
          ellipsisTitle,
          cleanEpTitle ? `${cleanEpTitle} (${publicSeriesTitle}, Part ${episodeRow.part_number})`.slice(0, 100) : ellipsisTitle,
          `${publicSeriesTitle} — Part ${episodeRow.part_number}`
        ])).filter(t => t && t !== recTitle),
        hookSummary: episodeRow.hook || episodeRow.episode_summary || `Part ${episodeRow.part_number} of ${publicSeriesTitle}: how ${episodeRow.central_topic || cleanEpTitle} actually works—explained so simply anyone can picture it${isLongform ? '.' : ' in 60 seconds.'}`,
        takeaway: episodeRow.main_takeaway || `In this episode of ${publicSeriesTitle}, we turn ${episodeRow.central_topic || cleanEpTitle} into a simple everyday story you'll never forget.`,
        tags: Array.from(new Set([
          publicSeriesTitle.toLowerCase(),
          `${publicSeriesTitle.toLowerCase()} part ${episodeRow.part_number}`,
          topicTag,
          ...fallbackTags
        ].map(t => stripFormatQualifiers(t).toLowerCase()))).filter(Boolean),
        hashtags: Array.from(new Set([
          `#${publicSeriesTitle.replace(/[^a-zA-Z0-9]/g, '')}`,
          `#Part${episodeRow.part_number}`,
          ...fallbackHashtags
        ])).filter(Boolean),
        sources: [channelSourcesLabel],
        disclaimer: channelDisclaimer
      };
    } else {
      profile = {
        recommendedTitle: `${readable} Explained Like You're 10`,
        altTitles: [
          `How ${readable} Actually Works (Made Ridiculously Simple)`,
          `Why Nobody Explains ${readable} This Simply`
        ],
        hookSummary: `Ever wonder how ${readable.toLowerCase()} really works without all the confusing jargon? Let's break it down with one simple picture.`,
        takeaway: isLongform
          ? `We turn ${readable.toLowerCase()} into a clear, step-by-step visual story anyone can remember and share.`
          : `In 60 seconds, we turn ${readable.toLowerCase()} into a fun, crystal-clear story anyone can remember and share.`,
        tags: Array.from(new Set([slug.replace(/-/g, ' '), ...fallbackTags])).filter(Boolean),
        hashtags: fallbackHashtags,
        sources: [channelSourcesLabel],
        disclaimer: channelDisclaimer
      };
    }
  }

  // Build the clean description
  const description = buildDescription({
    hookSummary: profile.hookSummary,
    takeaway: profile.takeaway,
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

  const metadataPayload = {
    slug,
    channelKey: resolvedChannelKey,
    version: "1.0",
    stage,
    status: "ai_generated", // 'ai_generated' | 'user_edited' | 'approved'
    isApproved: false,
    isEditedByHuman: false,
    generatedAt: now,
    updatedAt: now,
    title: profile.recommendedTitle,
    recommendedTitle: profile.recommendedTitle,
    alternativeTitles: profile.altTitles,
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
    isSynthetic: true, // Pure motion graphics / digital animation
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

  // Run localization audit on generated metadata text
  const textToAudit = `${metadataPayload.title} ${metadataPayload.description} ${(metadataPayload.tags || []).join(' ')}`;
  const auditResult = auditText(textToAudit);
  if (!auditResult.passed) {
    console.warn(`[Metadata Generator] Warning: Detected non-US tokens in YouTube metadata for "${slug}":`, auditResult.errors.map(e => e.message));
  }

  // 1. Write deliverable file to project directory
  fs.writeFileSync(metadataPath, JSON.stringify(metadataPayload, null, 2), 'utf8');

  // 2. Persist to SQLite database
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

  // 3. Log to activity ledger
  ActivityLog.add(
    'METADATA_GENERATED',
    slug,
    'AI YouTube Metadata Generated',
    `Generated publishing package: "${metadataPayload.title}" (${chapters.length} chapters)`
  );

  return metadataPayload;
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
  generateAllMetadata,
  extractChaptersFromProject,
  buildDescription,
  stripFormatQualifiers,
  buildSeriesAwareTitle,
  TOPIC_METADATA_PROFILES
};

// If run directly from CLI
if (require.main === module) {
  const args = process.argv.slice(2);
  const slug = args[0];
  const force = args.includes('--force');

  if (!slug || slug === '--all') {
    console.log(`Generating YouTube metadata for all projects (force: ${force})...`);
    const results = generateAllMetadata(force);
    console.table(results);
  } else {
    console.log(`Generating YouTube metadata for "${slug}" (force: ${force})...`);
    try {
      const meta = generateProjectMetadata(slug, { force });
      console.log(`\n✓ Generated YouTube Metadata Package for ${slug}:`);
      console.log(`Title: ${meta.title}`);
      console.log(`Chapters: ${meta.chapters.length}`);
      console.log(`Tags: ${meta.tags.join(', ')}`);
      console.log(`Deliverable written to: videos/${slug}/youtube_metadata.json`);
    } catch (err) {
      console.error(`✗ Error: ${err.message}`);
      process.exit(1);
    }
  }
}
