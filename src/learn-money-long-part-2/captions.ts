import { CaptionCue, CaptionToken } from "../kit/longform/essay";

const t = (text: string, role?: CaptionToken["role"], italic?: boolean): CaptionToken => ({
  text,
  role,
  italic,
});

/**
 * Persistent 1-line bottom-third subtitle track locked to shifted 60 FPS Whisper timing.
 * Inline variables strictly match the Tri-Color Semantic Lock:
 * - gold (#EFC565): Boss Match, Growth, Tax-Free Harvest, Steps 1 & 3
 * - blue (#59C0DF): Take-Home Pay, Employee Deposit, Rainy-Day Shield, HSA Shield
 * - coral (#E07890): Taxes, Withholding, Shrinkage, Late Oak Tax Bill
 */
export const CAPTION_CUES: CaptionCue[] = [
  // Hook (0.00s - 29.65s)
  { startFrame: 0, endFrame: 215, tokens: [t("Imagine working hard all month to earn a crisp "), t("$1,000", "gold"), t(" paycheck.")] },
  { startFrame: 215, endFrame: 368, tokens: [t("You rip open the envelope, ready to celebrate.")] },
  { startFrame: 368, endFrame: 556, tokens: [t("Wait—where did over "), t("$200", "coral"), t(" go?")] },
  { startFrame: 556, endFrame: 695, tokens: [t("You didn't drop it. Nobody robbed you.")] },
  { startFrame: 695, endFrame: 875, tokens: [t("Only "), t("$780", "blue"), t(" hit your bank account.")] },
  { startFrame: 875, endFrame: 1055, tokens: [t("Even crazier, workers walk right past "), t("thousands in free bonus cash", "gold"), t(".")] },
  { startFrame: 1055, endFrame: 1217, tokens: [t("Sitting quietly right on their "), t("boss's desk", "gold"), t(".")] },
  { startFrame: 1217, endFrame: 1413, tokens: [t("Why does a "), t("paycheck shrink", "coral"), t(" before it hits your hands?")] },
  { startFrame: 1413, endFrame: 1569, tokens: [t("Let's open up the paycheck machine from scratch.")] },
  { startFrame: 1569, endFrame: 1779, tokens: [t("We'll turn every mystery bite into "), t("four simple kitchen jars", "gold"), t(".")] },

  // Chapter 1: Taxes (29.65s - 108.83s)
  { startFrame: 1779, endFrame: 2036, tokens: [t("Picture your "), t("$1,000 paycheck", "gold"), t(" like a giant hot pizza box.")] },
  { startFrame: 2036, endFrame: 2256, tokens: [t("Before that box reaches your table, "), t("two slices vanish", "coral"), t(".")] },
  { startFrame: 2256, endFrame: 2400, tokens: [t("Not because someone stole your dinner.")] },
  { startFrame: 2400, endFrame: 2614, tokens: [t("Two neighborhood jars", "coral"), t(" just get fed first, all by itself.")] },
  { startFrame: 2614, endFrame: 2742, tokens: [t("Grown-ups call that "), t("paycheck taxes", "coral"), t(".")] },
  { startFrame: 2742, endFrame: 2929, tokens: [t("Let's peek inside both jars so nothing feels sneaky.")] },
  { startFrame: 2929, endFrame: 3140, tokens: [t("The first tiny bite goes to your "), t("town and country jar", "coral"), t(".")] },
  { startFrame: 3140, endFrame: 3376, tokens: [t("That slice pays for paved roads, public schools, bridges, and parks.")] },
  { startFrame: 3376, endFrame: 3591, tokens: [t("It even buys shiny red fire trucks when someone calls 911.")] },
  { startFrame: 3591, endFrame: 3705, tokens: [t("Every worker chips in a slice.")] },
  { startFrame: 3705, endFrame: 3896, tokens: [t("Nobody has to pave a highway in their own yard.")] },
  { startFrame: 3896, endFrame: 4121, tokens: [t("The second bite is about "), t("8 cents", "coral"), t(" out of every dollar you earn.")] },
  { startFrame: 4121, endFrame: 4327, tokens: [t("Think of that like a giant "), t("neighborhood health and grandpa club", "coral"), t(".")] },
  { startFrame: 4327, endFrame: 4508, tokens: [t("Half of that slice helps older folks when they stop working.")] },
  { startFrame: 4508, endFrame: 4659, tokens: [t("The other half helps pay doctor bills for seniors.")] },
  { startFrame: 4659, endFrame: 4797, tokens: [t("Here's the cool promise behind that jar.")] },
  { startFrame: 4797, endFrame: 4920, tokens: [t("You chip in "), t("8 cents", "coral"), t(" while you're young.")] },
  { startFrame: 4920, endFrame: 5101, tokens: [t("Future workers chip in for "), t("you", "blue"), t(" when your hair turns gray.")] },
  { startFrame: 5101, endFrame: 5292, tokens: [t("Now, remember a sneaky mistake we've talked about before?")] },
  { startFrame: 5292, endFrame: 5414, tokens: [t("Sometimes your job guesses wrong.")] },
  { startFrame: 5414, endFrame: 5562, tokens: [t("They drop "), t("too much pizza", "coral"), t(" into the first jar.")] },
  { startFrame: 5562, endFrame: 5782, tokens: [t("That's why some folks get a giant check back every spring.")] },
  { startFrame: 5782, endFrame: 5958, tokens: [t("Wait—that spring check "), t("isn't a surprise prize", "coral"), t(".")] },
  { startFrame: 5958, endFrame: 6197, tokens: [t("It's just your own "), t("cold pizza", "coral"), t(" coming back late, with no extra cheese.")] },
  { startFrame: 6197, endFrame: 6275, tokens: [t("That's "), t("bucket one", "coral"), t(".")] },
  { startFrame: 6275, endFrame: 6358, tokens: [t("Taxes aren't magic.")] },
  { startFrame: 6358, endFrame: 6530, tokens: [t("They're "), t("two shared jars", "coral"), t(" fed before dinner starts.")] },

  // Chapter 2: Boss Match (108.83s - 186.90s, includes Showcase #1 at f10172-f10532)
  { startFrame: 6530, endFrame: 6753, tokens: [t("Okay, "), t("eight slices", "blue"), t(" of your pizza are still warm in the box.")] },
  { startFrame: 6753, endFrame: 6946, tokens: [t("Now comes "), t("bucket two", "gold"), t(". This part is wild.")] },
  { startFrame: 6946, endFrame: 7113, tokens: [t("Imagine walking past your "), t("boss's desk", "gold"), t(" on payday.")] },
  { startFrame: 7113, endFrame: 7270, tokens: [t("Your boss sets down a special "), t("glass work jar", "gold"), t(".")] },
  { startFrame: 7270, endFrame: 7400, tokens: [t("They smile and make a crazy deal.")] },
  { startFrame: 7400, endFrame: 7603, tokens: [t("Drop "), t("$160", "blue"), t(" from your pizza money inside each month.")] },
  { startFrame: 7603, endFrame: 7815, tokens: [t("They'll drop a "), t("matching $160", "gold"), t(" right on top.")] },
  { startFrame: 7815, endFrame: 8060, tokens: [t("Wait—would anyone walk right past "), t("free cash", "gold"), t(" sitting in a jar?")] },
  { startFrame: 8060, endFrame: 8213, tokens: [t("Believe it or not, millions of folks do.")] },
  { startFrame: 8213, endFrame: 8441, tokens: [t("Grown-ups call this work piggy bank a "), t("401(k) match", "gold"), t(".")] },
  { startFrame: 8441, endFrame: 8608, tokens: [t("Let's watch what happens when you say yes instead.")] },
  { startFrame: 8608, endFrame: 8799, tokens: [t("Say you drop "), t("$160 a month", "blue"), t(" into that jar.")] },
  { startFrame: 8799, endFrame: 8924, tokens: [t("Your "), t("boss matches", "gold"), t(" every cent.")] },
  { startFrame: 8924, endFrame: 9236, tokens: [t("Together, "), t("$320 a month", "gold"), t(" rolls into a 500-company basket.")] },
  { startFrame: 9236, endFrame: 9397, tokens: [t("Leave that snowball rolling for "), t("30 years", "white"), t(".")] },
  { startFrame: 9397, endFrame: 9636, tokens: [t("Your own half grows past "), t("$360,000", "blue"), t(".")] },
  { startFrame: 9636, endFrame: 9714, tokens: [t("Pretty awesome, right?")] },
  { startFrame: 9714, endFrame: 9893, tokens: [t("Wait until you see the "), t("free half", "gold"), t(" your boss handed you.")] },
  { startFrame: 9893, endFrame: 10172, tokens: [t("Their matching cash "), t("doubles the pile past $720,000", "gold"), t(".")] },
  // Silent Showcase #1: f10172 - f10532 (no bottom caption during 6.00s pure motion showcase)
  { startFrame: 10532, endFrame: 10729, tokens: [t("That's over "), t("$360,000 extra bucks", "gold"), t(".")] },
  { startFrame: 10729, endFrame: 10933, tokens: [t("All for picking up "), t("free cash", "gold"), t(" your boss begged you to take.")] },
  { startFrame: 10933, endFrame: 11214, tokens: [t("Bucket two rule: never walk past "), t("free matching cash", "gold"), t(".")] },

  // Chapter 3: Seed vs Tree (186.90s - 259.25s, includes Showcase #2 at f14183-f14543)
  { startFrame: 11214, endFrame: 11460, tokens: [t("Now you have your "), t("shared jars", "coral"), t(" and your "), t("boss's jar", "gold"), t(".")] },
  { startFrame: 11460, endFrame: 11693, tokens: [t("How do I stop "), t("taxes", "coral"), t(" from shrinking my snowball later?")] },
  { startFrame: 11693, endFrame: 11946, tokens: [t("Welcome to "), t("bucket three", "gold"), t(": two magic tax-proof lunchboxes.")] },
  { startFrame: 11946, endFrame: 12180, tokens: [t("Picture holding a tiny acorn seed worth "), t("$1,000 today", "gold"), t(".")] },
  { startFrame: 12180, endFrame: 12314, tokens: [t("You plant that acorn in sunny soil.")] },
  { startFrame: 12314, endFrame: 12593, tokens: [t("Thirty years later, it becomes an oak tree worth over "), t("$17,000", "gold"), t(".")] },
  { startFrame: 12593, endFrame: 12822, tokens: [t("Now the "), t("tax collector", "coral"), t(" knocks and offers a choice.")] },
  { startFrame: 12822, endFrame: 13056, tokens: [t("Choice one: pay "), t("$200 tax", "gold"), t(" on the tiny acorn today.")] },
  { startFrame: 13056, endFrame: 13320, tokens: [t("Then keep the whole giant oak tree with "), t("zero tax ever", "gold"), t(".")] },
  { startFrame: 13320, endFrame: 13511, tokens: [t("Choice two: skip paying tax on the acorn today.")] },
  { startFrame: 13511, endFrame: 13842, tokens: [t("Wait 30 years, then hand over nearly "), t("$3,500", "coral"), t(" from your tree.")] },
  { startFrame: 13842, endFrame: 14183, tokens: [t("Would you rather pay "), t("$200 once", "gold"), t(", or nearly "), t("$3,500 later", "coral"), t("?")] },
  // Silent Showcase #2: f14183 - f14543
  { startFrame: 14543, endFrame: 14825, tokens: [t("That tiny-acorn trick is called a "), t("Roth IRA lunchbox", "gold"), t(".")] },
  { startFrame: 14825, endFrame: 15020, tokens: [t("You pay a tiny tax before dropping cash inside.")] },
  { startFrame: 15020, endFrame: 15267, tokens: [t("Then every dollar that seed grows stays "), t("yours tax-free forever", "gold"), t(".")] },
  { startFrame: 15267, endFrame: 15555, tokens: [t("In America, you can tuck over "), t("$7,000 a year", "gold"), t(" inside.")] },

  // Chapter 4: In-Place Spatial Continuity -> HSA 3-Lock Doctor Vault (259.25s - 293.85s)
  { startFrame: 15555, endFrame: 15806, tokens: [t("And wait—there's one even sneakier "), t("vault", "blue"), t(" most folks miss.")] },
  { startFrame: 15806, endFrame: 16167, tokens: [t("With the right health plan, you unlock a "), t("three-lock HSA", "blue"), t(".")] },
  { startFrame: 16167, endFrame: 16337, tokens: [t("Here's why people call it the unicorn piggy bank.")] },
  { startFrame: 16337, endFrame: 16492, tokens: [t("First: "), t("zero tax", "gold"), t(" when cash drops inside.")] },
  { startFrame: 16492, endFrame: 16667, tokens: [t("Second: "), t("zero tax", "gold"), t(" while it snowballs for years.")] },
  { startFrame: 16667, endFrame: 16929, tokens: [t("Third: "), t("zero tax", "blue"), t(" when spent on doctors, glasses, or medicine.")] },
  { startFrame: 16929, endFrame: 17125, tokens: [t("Every "), t("normal jar", "coral"), t(" gets taxed sooner or later.")] },
  { startFrame: 17125, endFrame: 17380, tokens: [t("This secret doctor lunchbox dodges taxes "), t("three times", "blue"), t(".")] },
  { startFrame: 17380, endFrame: 17631, tokens: [t("You can drop over "), t("$4,000 a year", "blue"), t(" inside and let it grow.")] },

  // Chapter 5: 4-Step Payday Map (293.85s - 327.70s)
  { startFrame: 17631, endFrame: 17856, tokens: [t("Okay, let's snap all four buckets into one "), t("payday map", "gold"), t(".")] },
  { startFrame: 17856, endFrame: 17955, tokens: [t("That brings us to "), t("bucket four", "white"), t(".")] },
  { startFrame: 17955, endFrame: 18111, tokens: [t("The exact order your dollars should march on payday.")] },
  { startFrame: 18111, endFrame: 18335, tokens: [t("Step one: "), t("grab your boss's free match", "gold"), t(" in that work jar first.")] },
  { startFrame: 18335, endFrame: 18426, tokens: [t("That's an "), t("instant double", "gold"), t(".")] },
  { startFrame: 18426, endFrame: 18693, tokens: [t("Step two: "), t("fill your rainy-day shield jar", "blue"), t(" for surprise repairs.")] },
  { startFrame: 18693, endFrame: 19065, tokens: [t("Step three: feed your "), t("HSA", "blue"), t(" and "), t("Roth acorn lunchbox", "gold"), t(" tax-free.")] },
  { startFrame: 19065, endFrame: 19263, tokens: [t("Step four: look at whatever cash is left in your bank.")] },
  { startFrame: 19263, endFrame: 19662, tokens: [t("Every penny left is "), t("guilt-free cash", "white"), t(" for tacos, trips, and fun.") ] },

  // Verdict & Bookend (327.70s - 340.50s)
  { startFrame: 19662, endFrame: 19867, tokens: [t("You don't need a "), t("messy spreadsheet", "coral"), t(" or tiny jars.")] },
  { startFrame: 19867, endFrame: 20005, tokens: [t("Just keep this "), t("payday pocket rule", "gold"), t(" close.")] },
  {
    startFrame: 20005,
    endFrame: 20259,
    allowTwoLines: true,
    tokens: [
      t("Grab the "),
      t("free match", "gold"),
      t(", guard a "),
      t("rainy day", "blue"),
      t(", and plant "),
      t("tax-free seeds", "gold"),
      t("."),
    ],
  },
  { startFrame: 20259, endFrame: 20430, tokens: [t("Then enjoy every dollar left on your plate.")] },
];
