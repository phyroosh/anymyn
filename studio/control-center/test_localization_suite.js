/**
 * ANYMYN STUDIO — USA AUDIENCE LOCALIZATION TEST SUITE
 * 
 * Verifies the USA Content Profile engine:
 * 1. Authoritative configuration loading & fallback.
 * 2. Currency formatting & natural spoken English translation.
 * 3. Token detector flags Indian/foreign currency tokens (₹, INR, rupees, lakhs, crores).
 * 4. Contextual comparison allowance (international FX comparisons).
 * 5. Hypothetical US personal-finance script validation.
 * 6. Legitimate international comparison validation.
 * 7. Live project auditing.
 * 8. REST API endpoints.
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const http = require('http');

const {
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
} = require('./localization_manager');

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    throw err;
  }
}

async function asyncTest(name, fn) {
  try {
    await fn();
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    throw err;
  }
}

async function runAllTests() {
  console.log('\n==========================================================');
  console.log('  RUNNING ANYMYN USA LOCALIZATION TEST SUITE');
  console.log('==========================================================\n');

  let passed = 0;

  // 1. Configuration & Default Profile
  runTest('Profile Loading: Default is USA content profile', () => {
    const profile = getActiveProfile();
    assert.strictEqual(profile.id, 'usa');
    assert.strictEqual(profile.targetMarket, 'United States');
    assert.strictEqual(profile.primaryAudience, 'American viewers');
    assert.strictEqual(profile.currency, 'USD');
    assert.strictEqual(profile.currencySymbol, '$');
    assert.strictEqual(profile.language, 'en');
    assert.strictEqual(profile.languageLocale, 'en-US');
    assert.strictEqual(profile.narrationVoice.voiceId, 'PmelHiOxd6s1PUEdOmwF');
    assert.strictEqual(profile.youtubeMetadata.defaultTimezone, 'America/New_York');
  });

  runTest('Profile Catalog: Supports listing and retrieving profiles', () => {
    const profiles = listProfiles();
    assert.ok(Array.isArray(profiles));
    assert.ok(profiles.length >= 1);
    const usa = getProfile('usa');
    assert.strictEqual(usa.id, 'usa');
  });

  // 2. Currency Formatting
  runTest('Currency Formatting: US standard decimal and comma separators', () => {
    assert.strictEqual(formatCurrency(1000), '$1,000');
    assert.strictEqual(formatCurrency(10000), '$10,000');
    assert.strictEqual(formatCurrency(125500.50), '$125,500.50');
    assert.strictEqual(formatCurrency(1500000, { compact: true }), '$1.5M');
    assert.strictEqual(formatCurrency(500), '$500');
  });

  // 3. Spoken Currency Conversion for Buster Narration
  runTest('Spoken Currency Translation: Spells numbers out naturally in American English', () => {
    assert.strictEqual(formatSpokenCurrency(500), 'five hundred dollars');
    assert.strictEqual(formatSpokenCurrency(1000), 'one thousand dollars');
    assert.strictEqual(formatSpokenCurrency(1500), 'fifteen hundred dollars');
    assert.strictEqual(formatSpokenCurrency(10000), 'ten thousand dollars');
    assert.strictEqual(formatSpokenCurrency(22000), 'twenty-two thousand dollars');
    assert.strictEqual(formatSpokenCurrency(102400), 'one hundred two thousand four hundred dollars');
  });

  // 4. Token Detection: Flags Indian currency & units in standard text
  runTest('Detector: Rejects Indian rupee symbol and currency names', () => {
    const res1 = auditText('A person earning ₹50,000 a month in personal savings.');
    assert.strictEqual(res1.passed, false);
    assert.ok(res1.errors.some(e => e.rule.includes('Rupee symbol')));

    const res2 = auditText('Send twenty thousand rupees to your savings account.');
    assert.strictEqual(res2.passed, false);
    assert.ok(res2.errors.some(e => e.rule.includes('Rupee currency word')));

    const res3 = auditText('In 10 years, your compound engine builds fifty lakh rupees.');
    assert.strictEqual(res3.passed, false);
    assert.ok(res3.errors.some(e => e.rule.includes('Lakh unit')));

    const res4 = auditText('The treasury accrued over 2 crores in revenue.');
    assert.strictEqual(res4.passed, false);
    assert.ok(res4.errors.some(e => e.rule.includes('Crore unit')));

    const res5 = auditText('A monthly deposit of 1,20,000 was transferred.');
    assert.strictEqual(res5.passed, false);
    assert.ok(res5.errors.some(e => e.rule.includes('Indian comma number formatting')));

    const res6 = auditText('Tags: personal finance india, judy insights, nifty 50');
    assert.strictEqual(res6.passed, false);
    assert.ok(res6.errors.some(e => e.rule.includes('India-specific finance/market tag leak')));
    assert.ok(res6.errors.some(e => e.rule.includes('Judy Insights')));
  });

  // 5. Contextual Check: Allows legitimate international comparisons
  runTest('Contextual Check: Allows non-USD references in legitimate international comparisons', () => {
    const comparisonText = `
      Let's look at a foreign exchange rate comparison:
      When we compare the US Dollar to the Indian Rupee on global currency exchange markets,
      one USD currently converts to approximately 86 INR.
      In India, everyday purchasing power differs greatly from in the US.
    `;
    assert.strictEqual(isLegitimateComparison(comparisonText), true);
    const res = auditText(comparisonText, { allowComparison: true });
    // Legitimate comparison passes error checks (treated as warnings, not blocking errors)
    assert.strictEqual(res.passed, true);
    assert.strictEqual(res.errors.length, 0);
    assert.ok(res.warnings.length > 0);
  });

  // 6. Test Case 1: Hypothetical US personal-finance script
  runTest('Test Case 1: Validates a full hypothetical US personal-finance script', () => {
    const usPersonalFinanceScript = `
      The biggest mistake with your paycheck isn't overspending. It's waiting until the end of the month to save whatever is left over.
      
      When your pay stub arrives with three thousand dollars, Parkinson's Law kicks in. If that money sits in your checking account, your brain treats it as spendable cash. You pay the rent on your apartment, fill your car with gas, and suddenly, zero dollars remain.
      
      The breakthrough is simple: pay yourself first. The moment your direct deposit lands, automate five hundred dollars straight into a high-yield savings account or a low-cost S&P 500 index fund.
      
      Whether building an emergency buffer or funding your 401(k) and Roth IRA, automating ten thousand dollars a year creates financial freedom without daily willpower.
    `;
    const auditRes = auditText(usPersonalFinanceScript);
    assert.strictEqual(auditRes.passed, true);
    assert.strictEqual(auditRes.errors.length, 0);
    assert.strictEqual(auditRes.warnings.length, 0);
  });

  // 7. Test Case 2: Flags Indian terminology in unrelated US personal finance
  runTest('Test Case 2: Accurately flags unintentional Indian terms in US financial advice', () => {
    const flawedScript = `
      When your salary slip arrives with fifty thousand rupees, transfer ten thousand rupees into your bank.
      In five years, this builds five lakh rupees.
    `;
    const auditRes = auditText(flawedScript);
    assert.strictEqual(auditRes.passed, false);
    assert.ok(auditRes.errors.length >= 3);
    assert.ok(auditRes.warnings.some(w => w.rule.includes('salary slip')));
  });

  // 8. REST API Endpoints Verification
  await asyncTest('API Verification: /api/localization/profile and /api/localization/audit/:slug', async () => {
    const app = expressApp();
    const server = http.createServer(app);
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const port = server.address().port;

    try {
      // Test GET /api/localization/profile
      const profRes = await fetchJson(`http://127.0.0.1:${port}/api/localization/profile`);
      assert.strictEqual(profRes.success, true);
      assert.strictEqual(profRes.activeProfileId, 'usa');
      assert.strictEqual(profRes.profile.currency, 'USD');
      assert.strictEqual(profRes.profile.targetMarket, 'United States');

      // Test GET /api/localization/audit/the-salary-trap
      const auditRes = await fetchJson(`http://127.0.0.1:${port}/api/localization/audit/the-salary-trap`);
      assert.strictEqual(auditRes.success, true);
      assert.strictEqual(auditRes.audit.slug, 'the-salary-trap');
      assert.strictEqual(auditRes.audit.currency, 'USD');
    } finally {
      await new Promise(r => server.close(r));
    }
  });

  console.log('\n==========================================================');
  console.log('  TEST RESULTS: 8 Passed, 0 Failed');
  console.log('==========================================================\n');
}

function expressApp() {
  const express = require('express');
  const app = express();
  app.use(express.json());

  app.get('/api/localization/profile', (req, res) => {
    const config = getLocalizationConfig();
    const active = getActiveProfile();
    const all = listProfiles();
    res.json({
      success: true,
      activeProfileId: config.activeProfile || 'usa',
      defaultProfileId: config.defaultProfile || 'usa',
      profile: active,
      allProfiles: all
    });
  });

  app.get('/api/localization/audit/:slug', (req, res) => {
    try {
      const report = auditProject(req.params.slug);
      res.json({ success: true, audit: report });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  return app;
}

async function fetchJson(url) {
  const res = await fetch(url);
  return res.json();
}

if (require.main === module) {
  runAllTests().catch(() => process.exit(1));
}

module.exports = { runAllTests };
