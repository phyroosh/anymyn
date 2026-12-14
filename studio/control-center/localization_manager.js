/**
 * ANYMYN STUDIO — Authoritative Centralized Localization Manager & Validator Engine
 * 
 * Enforces the USA Content Profile across the entire ANYMYN production pipeline:
 * - Single authoritative source of truth: studio/config/localization.json.
 * - Non-negotiable USD & American English defaults.
 * - Context-aware auditing for scripts, voiceover, research, visuals, and metadata.
 * - Spoken currency and number formatting utilities.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.env.ANYMYN_ROOT_DIR
  ? path.resolve(process.env.ANYMYN_ROOT_DIR)
  : path.resolve(__dirname, '../..');

const CONFIG_PATH = path.join(ROOT_DIR, 'studio', 'config', 'localization.json');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');

const DEFAULT_USA_PROFILE = {
  id: 'usa',
  name: 'United States (Default)',
  isDefault: true,
  targetMarket: 'United States',
  primaryAudience: 'American viewers',
  primaryLanguage: 'English (United States)',
  language: 'en',
  languageLocale: 'en-US',
  currency: 'USD',
  currencyCode: 'USD',
  currencySymbol: '$',
  currencySpokenForm: 'dollars',
  currencySubunit: 'cents',
  numberFormatting: {
    decimalSeparator: '.',
    thousandsSeparator: ',',
    style: 'en-US',
    conventions: 'US standard (e.g. $1,000, $10,000, $125,500.50, $1.5 million)'
  },
  dateFormat: 'Month Day, Year',
  measurementConventions: 'US customary units',
  financialTerminology: {
    style: 'Standard American',
    examples: {
      currency: 'dollars',
      fuel: 'gas / gasoline',
      housing: 'apartment',
      phone: 'cellphone',
      payment: 'check',
      timeOff: 'vacation',
      payRecord: 'pay stub',
      verticalTransit: 'elevator',
      retirementPlans: ['401(k)', 'Roth IRA', 'Traditional IRA'],
      institutions: [
        'Federal Reserve (Fed)',
        'Bureau of Labor Statistics (BLS)',
        'Consumer Financial Protection Bureau (CFPB)',
        'Securities and Exchange Commission (SEC)',
        'Internal Revenue Service (IRS)',
        'US Department of the Treasury',
        'Federal Reserve Economic Data (FRED)'
      ],
      accounts: [
        'checking account',
        'high-yield savings account (HYSA)',
        'brokerage account'
      ]
    }
  },
  narrationVoice: {
    voiceId: 'PmelHiOxd6s1PUEdOmwF',
    voiceName: 'Buster — Conversational, Original Eric',
    modelId: 'eleven_multilingual_v2',
    locale: 'en-US',
    stability: 0.50,
    similarityBoost: 0.75
  },
  youtubeMetadata: {
    defaultLanguage: 'en',
    defaultAudioLanguage: 'en-US',
    categoryId: '27',
    defaultTimezone: 'America/New_York'
  }
};

/**
 * Loads the localization configuration from disk.
 * Falls back safely to DEFAULT_USA_PROFILE if missing or corrupt.
 */
function getLocalizationConfig() {
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && parsed.profiles && parsed.activeProfile) {
        return parsed;
      }
    } catch (err) {
      console.warn(`[LocalizationManager] Failed to read ${CONFIG_PATH}, re-initializing with USA default:`, err.message);
    }
  }

  const initialConfig = {
    version: '1.0',
    activeProfile: 'usa',
    defaultProfile: 'usa',
    profiles: {
      usa: DEFAULT_USA_PROFILE
    }
  };

  try {
    const configDir = path.dirname(CONFIG_PATH);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(initialConfig, null, 2), 'utf8');
  } catch (err) {
    console.warn(`[LocalizationManager] Could not write ${CONFIG_PATH}:`, err.message);
  }

  return initialConfig;
}

/**
 * Returns the currently active profile (guaranteed USA by default).
 */
function getActiveProfile() {
  const config = getLocalizationConfig();
  const profileKey = config.activeProfile || config.defaultProfile || 'usa';
  return config.profiles[profileKey] || DEFAULT_USA_PROFILE;
}

/**
 * Returns a specific profile by ID.
 */
function getProfile(profileId) {
  const config = getLocalizationConfig();
  return config.profiles[profileId] || null;
}

/**
 * Returns all available profiles as an array.
 */
function listProfiles() {
  const config = getLocalizationConfig();
  return Object.values(config.profiles || {});
}

/**
 * Updates the active profile in configuration.
 */
function setActiveProfile(profileId) {
  const config = getLocalizationConfig();
  if (!config.profiles[profileId]) {
    throw new Error(`Profile "${profileId}" does not exist in localization configuration.`);
  }
  config.activeProfile = profileId;
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');
  return config.profiles[profileId];
}

/**
 * Adds or updates a profile in configuration.
 */
function saveProfile(profileData) {
  if (!profileData || !profileData.id) {
    throw new Error('Profile must have an "id" field.');
  }
  const config = getLocalizationConfig();
  config.profiles[profileData.id] = {
    ...profileData,
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');
  return config.profiles[profileData.id];
}

/**
 * Formats a numeric amount to US currency format.
 * Examples: 1000 -> "$1,000", 125500.5 -> "$125,500.50", 1500000 -> "$1.5M"
 */
function formatCurrency(amount, options = {}) {
  const num = Number(amount);
  if (isNaN(num)) return '$0';

  if (options.compact && Math.abs(num) >= 1_000_000) {
    const millions = (num / 1_000_000).toFixed(1).replace(/\.0$/, '');
    return `$${millions}M`;
  }
  if (options.compact && Math.abs(num) >= 1_000) {
    const thousands = (num / 1_000).toFixed(1).replace(/\.0$/, '');
    return `$${thousands}K`;
  }

  const parts = num.toFixed(options.decimals !== undefined ? options.decimals : (num % 1 !== 0 ? 2 : 0)).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${parts.join('.')}`;
}

/**
 * Small helper to convert an integer up to 999 into words.
 */
function smallNumberToWords(n) {
  const ones = [
    '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen'
  ];
  const tens = [
    '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
  ];

  if (n === 0) return '';
  if (n < 20) return ones[n];
  if (n < 100) {
    const remainder = n % 10;
    return tens[Math.floor(n / 10)] + (remainder > 0 ? `-${ones[remainder]}` : '');
  }
  const remainder = n % 100;
  return `${ones[Math.floor(n / 100)]} hundred` + (remainder > 0 ? ` ${smallNumberToWords(remainder)}` : '');
}

/**
 * Converts a positive integer into standard spoken English words.
 */
function numberToWords(num) {
  const n = Math.floor(Math.abs(Number(num)));
  if (n === 0) return 'zero';

  // Common colloquial spoken forms for US numbers:
  if (n === 1500) return 'fifteen hundred';
  if (n === 2500) return 'twenty-five hundred';
  if (n === 3500) return 'thirty-five hundred';

  const scales = [
    { value: 1_000_000_000, name: 'billion' },
    { value: 1_000_000, name: 'million' },
    { value: 1_000, name: 'thousand' }
  ];

  let remaining = n;
  const parts = [];

  for (const scale of scales) {
    if (remaining >= scale.value) {
      const count = Math.floor(remaining / scale.value);
      parts.push(`${numberToWords(count)} ${scale.name}`);
      remaining %= scale.value;
    }
  }

  if (remaining > 0) {
    parts.push(smallNumberToWords(remaining));
  }

  return parts.join(' ').trim();
}

/**
 * Converts monetary values into natural spoken English for Buster voiceover.
 * Examples:
 *   500 -> "five hundred dollars"
 *   1500 -> "fifteen hundred dollars"
 *   10000 -> "ten thousand dollars"
 *   102400 -> "one hundred two thousand four hundred dollars"
 */
function formatSpokenCurrency(amount) {
  const num = Math.round(Number(amount));
  if (isNaN(num)) return 'zero dollars';
  const words = numberToWords(num);
  return `${words} dollar${num === 1 ? '' : 's'}`;
}

/**
 * Contextual pattern matcher for accidental Indian/non-US localization.
 */
const FORBIDDEN_TOKENS = [
  { pattern: /₹/g, name: 'Rupee symbol (₹)', severity: 'error' },
  { pattern: /\bINR\b/g, name: 'INR currency code', severity: 'error' },
  { pattern: /\brupees?\b/gi, name: 'Rupee currency word', severity: 'error' },
  { pattern: /\blakhs?\b/gi, name: 'Lakh unit', severity: 'error' },
  { pattern: /\bcrores?\b/gi, name: 'Crore unit', severity: 'error' },
  { pattern: /\bpaise?\b|\bpaisa\b/gi, name: 'Paisa currency word', severity: 'error' },
  { pattern: /\bcrorepati\b/gi, name: 'Indian regional term (crorepati)', severity: 'error' },
  { pattern: /\b\d{1,2},\d{2},\d{3}\b/g, name: 'Indian comma number formatting (e.g. 1,00,000)', severity: 'error' },
  { pattern: /\bpersonal finance india\b|\bindian stock market\b|\bnifty\s*50\b|\bsensex\b|\bsebi\b/gi, name: 'India-specific finance/market tag leak', severity: 'error' },
  { pattern: /\bjudy insights\b/gi, name: 'Legacy third-party channel tag leak (Judy Insights)', severity: 'error' }
];

const NON_US_VOCABULARY = [
  { pattern: /\bpetrol\b/gi, suggestion: 'gas / gasoline', severity: 'warning' },
  { pattern: /\bcheques?\b/gi, suggestion: 'check / checks', severity: 'warning' },
  { pattern: /\bsalary slips?\b/gi, suggestion: 'pay stub / pay stubs', severity: 'warning' },
  { pattern: /\bmobile phones?\b/gi, suggestion: 'cellphone / cellphones', severity: 'warning' },
  { pattern: /\bcolour\b/gi, suggestion: 'color', severity: 'warning' },
  { pattern: /\bbehaviour\b/gi, suggestion: 'behavior', severity: 'warning' },
  { pattern: /\brealise\b/gi, suggestion: 'realize', severity: 'warning' },
  { pattern: /\bfavour\b/gi, suggestion: 'favor', severity: 'warning' }
];

const COMPARISON_INDICATORS = [
  /exchange rate/i,
  /foreign exchange/i,
  /compare.*(usd|dollar).*(inr|rupee)/i,
  /currency conversion/i,
  /in india.*in the (us|united states)/i,
  /international comparison/i,
  /global currencies/i
];

/**
 * Checks if a block of text is engaged in a legitimate international comparison.
 */
function isLegitimateComparison(text) {
  if (!text) return false;
  return COMPARISON_INDICATORS.some(regex => regex.test(text));
}

/**
 * Audits a string of text for accidental non-US localization mistakes.
 * 
 * @param {string} text - The text to inspect
 * @param {Object} options - { allowComparison: boolean, filename: string }
 * @returns {Object} Audit outcome { passed, errors: [], warnings: [], matches: [] }
 */
function auditText(text, options = {}) {
  if (!text || typeof text !== 'string') {
    return { passed: true, errors: [], warnings: [], matches: [] };
  }

  const errors = [];
  const warnings = [];
  const matches = [];

  const isComparison = options.allowComparison !== false && isLegitimateComparison(text);

  FORBIDDEN_TOKENS.forEach(rule => {
    let match;
    const regex = new RegExp(rule.pattern);
    while ((match = regex.exec(text)) !== null) {
      const matchIndex = match.index;
      const snippetStart = Math.max(0, matchIndex - 30);
      const snippetEnd = Math.min(text.length, matchIndex + match[0].length + 30);
      const snippet = text.slice(snippetStart, snippetEnd).replace(/\n/g, ' ');

      if (isComparison) {
        warnings.push({
          rule: rule.name,
          match: match[0],
          snippet: `...${snippet}...`,
          message: `Permitted in context: Detected international comparison context for "${match[0]}"`
        });
      } else {
        errors.push({
          rule: rule.name,
          match: match[0],
          snippet: `...${snippet}...`,
          message: `Forbidden in US-first content: "${match[0]}" (${rule.name}). Must use USD and American conventions.`
        });
      }

      matches.push({
        token: match[0],
        rule: rule.name,
        isComparison
      });
    }
  });

  NON_US_VOCABULARY.forEach(rule => {
    let match;
    const regex = new RegExp(rule.pattern);
    while ((match = regex.exec(text)) !== null) {
      const snippetStart = Math.max(0, match.index - 25);
      const snippetEnd = Math.min(text.length, match.index + match[0].length + 25);
      const snippet = text.slice(snippetStart, snippetEnd).replace(/\n/g, ' ');

      warnings.push({
        rule: `Non-US wording: "${match[0]}"`,
        suggestion: rule.suggestion,
        snippet: `...${snippet}...`,
        message: `Prefer US vocabulary: "${match[0]}" ➔ "${rule.suggestion}"`
      });
    }
  });

  return {
    passed: errors.length === 0,
    hasWarnings: warnings.length > 0,
    isLegitimateComparison: isComparison,
    errors,
    warnings,
    matches
  };
}

/**
 * Audits a video project directory across all 5 key production layers:
 * 1. Script
 * 2. Voiceover Handoff
 * 3. Research & Calculations
 * 4. Storyboard & Remotion Compositions (Visuals)
 * 5. YouTube Metadata
 * 
 * @param {string} slug - Project slug
 * @returns {Object} Comprehensive Project Audit Report
 */
function auditProject(slug) {
  const projectDir = path.isAbsolute(slug) ? slug : path.join(VIDEOS_DIR, slug);
  const baseSlug = path.basename(projectDir);

  if (!fs.existsSync(projectDir)) {
    throw new Error(`Project directory not found: ${projectDir}`);
  }

  const report = {
    slug: baseSlug,
    targetMarket: 'United States',
    primaryLanguage: 'English (United States)',
    currency: 'USD',
    auditedAt: new Date().toISOString(),
    overallPassed: true,
    totalErrors: 0,
    totalWarnings: 0,
    sections: {}
  };

  function checkFile(relPath, categoryName) {
    const fullPath = path.join(projectDir, relPath);
    if (!fs.existsSync(fullPath)) {
      return { exists: false, passed: true, errors: [], warnings: [] };
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    const res = auditText(content, { filename: relPath });
    if (!res.passed) {
      report.overallPassed = false;
    }
    report.totalErrors += res.errors.length;
    report.totalWarnings += res.warnings.length;
    return {
      exists: true,
      path: relPath,
      passed: res.passed,
      errors: res.errors,
      warnings: res.warnings,
      isLegitimateComparison: res.isLegitimateComparison
    };
  }

  // 1. Script Layer
  report.sections.script = checkFile('script/script.md', 'Script');

  // 2. Voiceover Layer
  report.sections.voiceoverScript = checkFile('voiceover/elevenlabs_script.txt', 'ElevenLabs Narration');
  report.sections.voiceoverDirection = checkFile('voiceover/voiceover_direction.md', 'Voice Direction');

  // 3. Research & Math Layer
  report.sections.researchNotes = checkFile('research/research_notes.md', 'Research Notes');
  report.sections.calculations = checkFile('research/verified_calculations.json', 'Verified Calculations');

  // 4. Storyboard & Visual Metaphors Layer
  report.sections.storyboard = checkFile('storyboard/storyboard.md', 'Storyboard');
  report.sections.retentionMap = checkFile('retention_map.md', 'Retention Map');

  // 5. Visual Remotion Code Layer
  const srcDir = path.join(projectDir, 'src');
  const remotionErrors = [];
  const remotionWarnings = [];
  if (fs.existsSync(srcDir)) {
    function scanFiles(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const ent of entries) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
          scanFiles(full);
        } else if (/\.(tsx|ts|jsx|js)$/.test(ent.name)) {
          const code = fs.readFileSync(full, 'utf8');
          const fileAudit = auditText(code, { filename: path.relative(projectDir, full) });
          if (!fileAudit.passed) {
            fileAudit.errors.forEach(e => remotionErrors.push({ ...e, file: path.relative(projectDir, full) }));
          }
          fileAudit.warnings.forEach(w => remotionWarnings.push({ ...w, file: path.relative(projectDir, full) }));
        }
      }
    }
    scanFiles(srcDir);
  }
  if (remotionErrors.length > 0) {
    report.overallPassed = false;
  }
  report.totalErrors += remotionErrors.length;
  report.totalWarnings += remotionWarnings.length;
  report.sections.visualCompositions = {
    exists: fs.existsSync(srcDir),
    passed: remotionErrors.length === 0,
    errors: remotionErrors,
    warnings: remotionWarnings
  };

  // 6. YouTube Metadata Layer
  report.sections.youtubeMetadata = checkFile('youtube_metadata.json', 'YouTube Metadata');

  return report;
}

// Direct CLI invocation
if (require.main === module) {
  const args = process.argv.slice(2);
  const command = args[0] || 'profile';

  if (command === 'profile') {
    const profile = getActiveProfile();
    console.log('\n======================================================');
    console.log('  ANYMYN PERMANENT LOCALIZATION PROFILE');
    console.log('======================================================');
    console.log(`  Target Market:        ${profile.targetMarket}`);
    console.log(`  Primary Audience:     ${profile.primaryAudience}`);
    console.log(`  Language & Locale:    ${profile.languageName || profile.primaryLanguage} (${profile.languageLocale})`);
    console.log(`  Default Currency:     ${profile.currency} (${profile.currencySymbol})`);
    console.log(`  Spoken Currency:      ${profile.currencySpokenForm}`);
    console.log(`  Narration Voice:      ${profile.narrationVoice.voiceName} (${profile.narrationVoice.voiceId})`);
    console.log(`  YouTube Timezone:     ${profile.youtubeMetadata.defaultTimezone}`);
    console.log('======================================================\n');
  } else if (command === 'audit') {
    const slug = args[1] || 'money-management-part-5';
    console.log(`\nRunning USA Localization Audit on "${slug}"...`);
    try {
      const res = auditProject(slug);
      console.log(`Status: ${res.overallPassed ? '✅ PASS' : '❌ FAIL'}`);
      console.log(`Errors: ${res.totalErrors}, Warnings: ${res.totalWarnings}`);
      if (!res.overallPassed) {
        console.log('\nErrors detected:');
        Object.entries(res.sections).forEach(([sec, data]) => {
          if (data.errors && data.errors.length > 0) {
            console.log(`\n  [${sec}] (${data.errors.length} errors):`);
            data.errors.forEach(e => console.log(`    - ${e.rule}: ${e.message}`));
          }
        });
      }
    } catch (err) {
      console.error('Audit failed:', err.message);
      process.exit(1);
    }
  } else {
    console.log('Usage: node localization_manager.js [profile|audit <slug>]');
  }
}

module.exports = {
  CONFIG_PATH,
  DEFAULT_USA_PROFILE,
  getLocalizationConfig,
  getActiveProfile,
  getProfile,
  listProfiles,
  setActiveProfile,
  saveProfile,
  formatCurrency,
  formatSpokenCurrency,
  numberToWords,
  auditText,
  auditProject,
  isLegitimateComparison
};
