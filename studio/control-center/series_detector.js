/**
 * ANYMYN — Automatic Series Detection & Intent Parser
 *
 * Distinguishes:
 * - Series title (overall recurring concept, NEVER containing "Part N")
 * - Episode title (unique title/subtitle of an individual video)
 * - Part number (integer position within the series)
 * - Fresh-chat continuation prompts ("Let's create the next parts", etc.)
 * - One-off standalone video requests (never auto-create a series)
 * - Genuine ambiguity (ask 1 concise clarification instead of merging unrelated work)
 */

const WORD_NUMBERS = {
  one: 1, first: 1,
  two: 2, second: 2,
  three: 3, third: 3,
  four: 4, fourth: 4,
  five: 5, fifth: 5,
  six: 6, sixth: 6,
  seven: 7, seventh: 7,
  eight: 8, eighth: 8,
  nine: 9, ninth: 9,
  ten: 10, tenth: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20
};

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function parsePartToken(raw) {
  if (raw === null || raw === undefined) return null;
  const s = String(raw).trim().toLowerCase();
  if (/^\d+$/.test(s)) {
    const n = parseInt(s, 10);
    return n > 0 ? n : null;
  }
  return WORD_NUMBERS[s] || null;
}

function cleanTitleText(str) {
  return String(str || '')
    .trim()
    .replace(/^["""']+|["""'.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingVerbPrefix(str) {
  return String(str || '')
    .replace(/^(?:please\s+)?(?:let'?s\s+)?(?:create|make|produce|build|generate|write|start|do|record|animate|continue|resume)\s+(?:a\s+new\s+|an?\s+|the\s+)?(?:video\s+(?:called|titled|named|on|about)\s+)?/i, '')
    .trim();
}

function normalizeForMatch(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\b(the|my|a|an|our|series|video|videos|financial|finance)\b/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchExistingSeries(query, existingSeries = []) {
  if (!query || !Array.isArray(existingSeries) || existingSeries.length === 0) {
    return { exact: null, matches: [] };
  }

  const cleanQuery = cleanTitleText(query);
  const querySlug = slugify(cleanQuery);
  const queryLower = cleanQuery.toLowerCase();
  const queryTokens = normalizeForMatch(cleanQuery).split(' ').filter(t => t.length >= 2);

  // 1. Exact title or slug match
  for (const ser of existingSeries) {
    const title = ser.canonicalTitle || ser.canonical_title || '';
    if (title.toLowerCase() === queryLower || ser.slug === querySlug) {
      return { exact: ser, matches: [ser] };
    }
  }

  // 2. Substring / token overlap scoring
  const scored = [];
  for (const ser of existingSeries) {
    const title = ser.canonicalTitle || ser.canonical_title || '';
    const topic = ser.generalTopic || ser.general_topic || '';
    const titleLower = title.toLowerCase();
    const haystack = `${titleLower} ${topic.toLowerCase()} ${ser.slug}`.trim();

    let score = 0;
    if (titleLower.includes(queryLower) && queryLower.length >= 4) {
      score += 100;
    } else if (queryLower.includes(titleLower) && titleLower.length >= 4) {
      score += 90;
    }

    if (queryTokens.length > 0) {
      const titleTokens = new Set(normalizeForMatch(title).split(' ').filter(t => t.length >= 2));
      const allTokens = new Set(normalizeForMatch(haystack).split(' ').filter(t => t.length >= 2));
      let titleHits = 0;
      let anyHits = 0;
      for (const t of queryTokens) {
        if (titleTokens.has(t)) titleHits++;
        if (allTokens.has(t)) anyHits++;
      }
      if (titleHits > 0) {
        score += (titleHits / queryTokens.length) * 70 + titleHits * 10;
      } else if (anyHits > 0) {
        score += (anyHits / queryTokens.length) * 35;
      }
    }

    if (score >= 30) {
      scored.push({ series: ser, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length === 0) return { exact: null, matches: [] };

  // Strong dominant top match
  if (scored.length === 1 || (scored[0].score >= 85 && scored[0].score - scored[1].score >= 25)) {
    return { exact: scored[0].series, matches: scored.map(s => s.series) };
  }

  return { exact: null, matches: scored.map(s => s.series) };
}

/**
 * Strips any Part/Episode markers from a raw title so canonical series titles
 * never contain "Part 1", "Episode 2", etc.
 */
function stripPartMarkers(rawTitle) {
  return cleanTitleText(
    String(rawTitle || '')
      .replace(/\s*[\(\[\{]?\s*(?:part|episode|ep\.?)\s*#?\s*(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|first|second|third)\s*[\)\]\}]?(?:\s*[:—–-]\s*.*)?$/i, '')
      .replace(/[\s:—–-]+$/, '')
  );
}

function matchChannelFromRequest(requestText, existingChannels = []) {
  if (!requestText || !Array.isArray(existingChannels) || existingChannels.length === 0) {
    return null;
  }
  const rawLower = String(requestText).toLowerCase();
  const rawSlug = slugify(rawLower);

  const scored = [];
  for (const ch of existingChannels) {
    const chId = String(ch.id || '').toLowerCase();
    const chName = String(ch.name || '').toLowerCase();
    const chNiche = String(ch.niche || '').replace(/_/g, ' ').toLowerCase();
    const ytTitle = String(ch.youtubeTitle || ch.youtube_title || '').toLowerCase();
    let score = 0;

    if (chId && rawSlug.includes(chId)) score += 100;
    if (chName && rawLower.includes(chName)) score += 100;
    if (ytTitle && rawLower.includes(ytTitle)) score += 90;
    if (chNiche && chNiche.length >= 4 && rawLower.includes(chNiche)) score += 75;

    if (score >= 70) {
      scored.push({ channel: ch, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length === 0) return null;
  if (scored.length === 1 || scored[0].score - scored[1].score >= 20) {
    return scored[0].channel;
  }
  return null;
}

function detectFormatFromRequest(requestText) {
  const raw = String(requestText || '').trim();
  if (!raw) return null;
  if (/\b(?:long[\s-]*form|widescreen|16\s*[:x]\s*9|youtube\s+essay|full[\s-]*length|deep[\s-]*dive)\b/i.test(raw)) {
    return 'longform';
  }
  if (/\b(?:short[\s-]*form|shorts?|reels?|tiktok|vertical|9\s*[:x]\s*16|60[\s-]*sec(?:ond)?s?)\b/i.test(raw)) {
    return 'short';
  }
  return null;
}

function attachChannelResolution(result, requestText, existingChannels = []) {
  const matchedSerChannelKey = result.matchedSeries?.channelKey || result.matchedSeries?.channel_key || null;
  let matchedChannel = matchedSerChannelKey
    ? (existingChannels.find(c => c.id === matchedSerChannelKey) || null)
    : null;
  if (!matchedChannel) {
    matchedChannel = matchChannelFromRequest(requestText, existingChannels);
  }
  const channelKey = matchedSerChannelKey || matchedChannel?.id || null;
  const needsChannelSelection = Boolean(!channelKey && existingChannels.length > 1);
  const videoFormat = detectFormatFromRequest(requestText);
  const needsFormatSelection = Boolean(!videoFormat);
  return {
    ...result,
    channelKey,
    matchedChannel,
    needsChannelSelection,
    videoFormat,
    needsFormatSelection
  };
}

/**
 * Detects whether a user prompt belongs to a multi-part series, asks to continue
 * saved series in a fresh chat, is a one-off standalone video, or needs clarification.
 *
 * @param {string} requestText
 * @param {Array<Object>} existingSeries
 * @param {Array<Object>} existingChannels
 * @returns {Object} Structured detection result
 */
function detectSeriesIntent(requestText, existingSeries = [], existingChannels = []) {
  const finish = (res) => attachChannelResolution(res, requestText, existingChannels);
  const raw = String(requestText || '').trim();
  if (!raw) {
    return finish({
      intent: 'one_off',
      isSeriesRequest: false,
      needsSeriesSelection: false,
      isAmbiguous: false,
      canonicalSeriesTitle: null,
      seriesSlug: null,
      partNumber: null,
      episodeSubtitle: null,
      matchedSeries: null,
      candidates: [],
      clarificationQuestion: null
    });
  }

  // Pattern A: Generic fresh-chat continuation without naming a specific series
  // e.g. "Let's create next video.", "Let's create next episode.", "Let's create next parts.",
  // "I want to continue one of my series.", "Let's create next video for Self Improvement."
  const genericContinuationRe = /^(?:please\s+)?(?:let'?s\s+|i\s+want\s+to\s+|we\s+should\s+|can\s+you\s+)?(?:create|make|do|start|continue|resume|work\s+on)\s+(?:the\s+|one\s+of\s+(?:my|our|the)\s+|another\s+|my\s+)?(?:next\s+(?:parts?|episodes?|videos?)|another\s+(?:part|episode|video)|(?:my\s+|our\s+|the\s+)?(?:financial\s+(?:video\s+)?|video\s+)?series)(?:\s+(?:for|on|in)\s+(?:the\s+|my\s+)?(.+?)(?:\s+channel)?)?\s*[.!?]*$/i;
  const genericMatch = raw.match(genericContinuationRe);
  if (genericMatch) {
    const channelHint = genericMatch[1] ? cleanTitleText(genericMatch[1]) : null;
    const hintedChannel = channelHint ? matchChannelFromRequest(channelHint, existingChannels) : null;
    const scopedCandidates = hintedChannel
      ? existingSeries.filter(s => (s.channelKey || s.channel_key) === hintedChannel.id)
      : existingSeries;
    return finish({
      intent: 'list_for_continuation',
      isSeriesRequest: true,
      needsSeriesSelection: true,
      isAmbiguous: false,
      canonicalSeriesTitle: null,
      seriesSlug: null,
      partNumber: null,
      episodeSubtitle: null,
      matchedSeries: null,
      candidates: scopedCandidates,
      clarificationQuestion: null
    });
  }

  // Pattern B: Part/Episode of an existing/named series:
  // e.g. "Create Part 2 of my investing series."
  // e.g. "Make another part of the financial literacy series."
  // e.g. "Let's continue the budgeting series."
  const ofSeriesMatch = raw.match(
    /(?:part|episode|ep\.?)\s*#?\s*(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:of|for|in)\s+(?:the\s+|my\s+|our\s+)?(.+?)(?:\s+series)?[.!?]*$/i
  );
  if (ofSeriesMatch) {
    const partNumber = parsePartToken(ofSeriesMatch[1]);
    const seriesQuery = cleanTitleText(ofSeriesMatch[2].replace(/\s+series$/i, ''));
    const matchRes = matchExistingSeries(seriesQuery, existingSeries);

    if (matchRes.exact) {
      return finish({
        intent: 'create_or_open_episode',
        isSeriesRequest: true,
        needsSeriesSelection: false,
        isAmbiguous: false,
        canonicalSeriesTitle: matchRes.exact.canonicalTitle || matchRes.exact.canonical_title,
        seriesSlug: matchRes.exact.slug,
        partNumber,
        episodeSubtitle: null,
        matchedSeries: matchRes.exact,
        candidates: [matchRes.exact],
        clarificationQuestion: null
      });
    }

    if (matchRes.matches.length > 1) {
      return finish({
        intent: 'clarify',
        isSeriesRequest: true,
        needsSeriesSelection: true,
        isAmbiguous: true,
        canonicalSeriesTitle: null,
        seriesSlug: null,
        partNumber,
        episodeSubtitle: null,
        matchedSeries: null,
        candidates: matchRes.matches,
        clarificationQuestion: `Multiple series match "${seriesQuery}". Which series did you mean for Part ${partNumber}?`
      });
    }

    // No existing series matched
    const canonicalTitle = cleanTitleText(seriesQuery);
    return finish({
      intent: 'create_or_open_episode',
      isSeriesRequest: true,
      needsSeriesSelection: false,
      isAmbiguous: false,
      canonicalSeriesTitle: canonicalTitle,
      seriesSlug: slugify(canonicalTitle),
      partNumber,
      episodeSubtitle: null,
      matchedSeries: null,
      candidates: [],
      clarificationQuestion: null
    });
  }

  // Pattern C: "continue/another part of <X> series"
  const namedSeriesContinueMatch = raw.match(
    /(?:continue|resume|another\s+part\s+(?:of|for)|next\s+(?:part|episode)\s+(?:of|for))\s+(?:the\s+|my\s+|our\s+)?(.+?)\s+series[.!?]*$/i
  ) || raw.match(
    /(?:continue|resume)\s+(?:the\s+|my\s+|our\s+)?(.+?)[.!?]*$/i
  );

  if (namedSeriesContinueMatch) {
    const seriesQuery = cleanTitleText(
      namedSeriesContinueMatch[1].replace(/\s+series$/i, '')
    );
    // Avoid catching generic "my financial video series" if somehow missed above
    if (/^(?:financial\s+(?:video\s+)?|video\s+)?(?:series|one\s+of\s+my\s+series)$/i.test(seriesQuery)) {
      return finish({
        intent: 'list_for_continuation',
        isSeriesRequest: true,
        needsSeriesSelection: true,
        isAmbiguous: false,
        canonicalSeriesTitle: null,
        seriesSlug: null,
        partNumber: null,
        episodeSubtitle: null,
        matchedSeries: null,
        candidates: existingSeries,
        clarificationQuestion: null
      });
    }

    const matchRes = matchExistingSeries(seriesQuery, existingSeries);
    if (matchRes.exact) {
      return finish({
        intent: 'continue_series',
        isSeriesRequest: true,
        needsSeriesSelection: false,
        isAmbiguous: false,
        canonicalSeriesTitle: matchRes.exact.canonicalTitle || matchRes.exact.canonical_title,
        seriesSlug: matchRes.exact.slug,
        partNumber: null,
        episodeSubtitle: null,
        matchedSeries: matchRes.exact,
        candidates: [matchRes.exact],
        clarificationQuestion: null
      });
    }
    if (matchRes.matches.length > 1) {
      return finish({
        intent: 'clarify',
        isSeriesRequest: true,
        needsSeriesSelection: true,
        isAmbiguous: true,
        canonicalSeriesTitle: null,
        seriesSlug: null,
        partNumber: null,
        episodeSubtitle: null,
        matchedSeries: null,
        candidates: matchRes.matches,
        clarificationQuestion: `Multiple saved series match "${seriesQuery}". Which one would you like to continue?`
      });
    }

    // Series mentioned by name doesn't exist yet -> ask concise clarification before silently creating
    return finish({
      intent: 'clarify',
      isSeriesRequest: true,
      needsSeriesSelection: existingSeries.length > 0,
      isAmbiguous: true,
      canonicalSeriesTitle: seriesQuery,
      seriesSlug: slugify(seriesQuery),
      partNumber: null,
      episodeSubtitle: null,
      matchedSeries: null,
      candidates: existingSeries,
      clarificationQuestion: `No saved series named "${seriesQuery}" was found. Would you like to start a new series "${seriesQuery}" at Part 1, or choose from existing series?`
    });
  }

  // Pattern D: Explicit Title + Part/Episode Number
  // e.g. "Money Management Skills You Need to Know — Part 1."
  // e.g. "Create Money Management Skills You Need to Know — Part 1."
  // e.g. "Investing Basics: Part 2 - Index Funds"
  const stripped = stripLeadingVerbPrefix(raw);
  const titlePartMatch = stripped.match(
    /^(.+?)\s*(?:[—–\-:|]+|\()\s*(?:part|episode|ep\.?)\s*#?\s*(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\)?(?:\s*[—–\-:]+\s*(.+?))?[.!?]*$/i
  ) || stripped.match(
    /^(.+?)\s+(?:part|episode|ep\.?)\s*#?\s*(\d+|one|two|three|four|five|six|seven|eight|nine|ten)(?:\s*[—–\-:]+\s*(.+?))?[.!?]*$/i
  );

  if (titlePartMatch) {
    const canonicalSeriesTitle = stripPartMarkers(titlePartMatch[1]);
    const partNumber = parsePartToken(titlePartMatch[2]);
    const episodeSubtitle = titlePartMatch[3] ? cleanTitleText(titlePartMatch[3]) : null;

    if (canonicalSeriesTitle && partNumber) {
      const matchRes = matchExistingSeries(canonicalSeriesTitle, existingSeries);
      const resolvedTitle = matchRes.exact
        ? (matchRes.exact.canonicalTitle || matchRes.exact.canonical_title)
        : canonicalSeriesTitle;
      const resolvedSlug = matchRes.exact ? matchRes.exact.slug : slugify(canonicalSeriesTitle);

      return finish({
        intent: 'create_or_open_episode',
        isSeriesRequest: true,
        needsSeriesSelection: false,
        isAmbiguous: false,
        canonicalSeriesTitle: resolvedTitle,
        seriesSlug: resolvedSlug,
        partNumber,
        episodeSubtitle,
        matchedSeries: matchRes.exact,
        candidates: matchRes.matches,
        clarificationQuestion: null
      });
    }
  }

  // Pattern E: Explicit "series" keyword (without "Part N") e.g. "Start a budgeting series"
  const explicitNewSeriesMatch = stripped.match(/^(.+?)\s+series[.!?]*$/i);
  if (explicitNewSeriesMatch) {
    const name = cleanTitleText(explicitNewSeriesMatch[1]);
    const matchRes = matchExistingSeries(name, existingSeries);
    if (matchRes.exact) {
      return finish({
        intent: 'continue_series',
        isSeriesRequest: true,
        needsSeriesSelection: false,
        isAmbiguous: false,
        canonicalSeriesTitle: matchRes.exact.canonicalTitle || matchRes.exact.canonical_title,
        seriesSlug: matchRes.exact.slug,
        partNumber: null,
        episodeSubtitle: null,
        matchedSeries: matchRes.exact,
        candidates: [matchRes.exact],
        clarificationQuestion: null
      });
    }
    return finish({
      intent: 'create_or_open_episode',
      isSeriesRequest: true,
      needsSeriesSelection: false,
      isAmbiguous: false,
      canonicalSeriesTitle: name,
      seriesSlug: slugify(name),
      partNumber: 1,
      episodeSubtitle: null,
      matchedSeries: null,
      candidates: [],
      clarificationQuestion: null
    });
  }

  // Pattern F: Check if a seemingly standalone topic closely overlaps an existing series title
  // Only flag ambiguity if an existing series title strongly overlaps (>= 85 score),
  // otherwise treat clearly as a one-off standalone video.
  const topicCandidate = cleanTitleText(stripped.replace(/^(?:video\s+(?:about|on)|explain(?:ing)?)\s+/i, ''));
  if (existingSeries.length > 0 && topicCandidate.length >= 4) {
    const overlap = matchExistingSeries(topicCandidate, existingSeries);
    if (overlap.exact) {
      const serTitle = overlap.exact.canonicalTitle || overlap.exact.canonical_title;
      return finish({
        intent: 'clarify',
        isSeriesRequest: false,
        needsSeriesSelection: false,
        isAmbiguous: true,
        canonicalSeriesTitle: serTitle,
        seriesSlug: overlap.exact.slug,
        partNumber: null,
        episodeSubtitle: topicCandidate,
        matchedSeries: overlap.exact,
        candidates: [overlap.exact],
        clarificationQuestion: `Should this be Part ${overlap.exact.nextPartNumber || overlap.exact.next_part_number || '?'} of the "${serTitle}" series, or a standalone one-off video?`
      });
    }
  }

  return finish({
    intent: 'one_off',
    isSeriesRequest: false,
    needsSeriesSelection: false,
    isAmbiguous: false,
    canonicalSeriesTitle: null,
    seriesSlug: null,
    partNumber: null,
    episodeSubtitle: null,
    matchedSeries: null,
    candidates: [],
    clarificationQuestion: null
  });
}

module.exports = {
  detectSeriesIntent,
  detectFormatFromRequest,
  matchExistingSeries,
  matchChannelFromRequest,
  stripPartMarkers,
  slugify,
  parsePartToken
};
