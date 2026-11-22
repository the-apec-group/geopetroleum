/**
 * Multi-layered B2B form anti-spam & gibberish detection utility.
 * Catches dot-stuffed Gmail bot addresses, high-entropy mixed-case random strings,
 * consonant-cluster gibberish, instant bot submissions, and single-token messages.
 */

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "10minutemail.com",
  "yopmail.com",
  "sharklasers.com",
  "trashmail.com",
  "maildrop.cc",
  "getnada.com",
]);

export const ALLOWED_CONTACT_SERVICES = new Set([
  "Environmental Risk Assessment (Phase I / II ESA)",
  "TCEQ / EPA Compliance & Tank Testing",
  "Canopy Imaging & LED Retrofit",
  "Fuel Tank Manufacturing (UL-142 / UL-2085)",
  "Dispenser Maintenance & Calibration",
  "24/7 Emergency Spill / NOV Response",
  "General Inquiry",
]);

export const MIN_FORM_FILL_MS = 2500;
export const CLIENT_JS_TOKEN = "gp-human-v1";

/**
 * Detects Gmail dot-stuffing (e.g. q.o.n.e.zi.f.ey.i36@gmail.com) and disposable domains.
 */
export function isSuspiciousEmail(email: string): boolean {
  const lower = email.trim().toLowerCase();
  const parts = lower.split("@");
  if (parts.length !== 2) return true;

  const [rawLocal, domain] = parts;
  const local = rawLocal.split("+")[0];

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return true;
  }

  const dotCount = (local.match(/\./g) || []).length;

  // Gmail / Googlemail dot-stuffing bot pattern (3+ dots or 3+ 1-2 char segments)
  if (domain === "gmail.com" || domain === "googlemail.com") {
    if (dotCount >= 3) return true;
    const segments = local.split(".");
    const tinySegments = segments.filter((s) => s.length <= 2).length;
    if (segments.length >= 3 && tinySegments >= 3) return true;
  }

  // Excessive dots on any domain (e.g. a.b.c.d.e@domain.com)
  if (dotCount >= 4) {
    return true;
  }

  return false;
}

/**
 * Counts uppercase <-> lowercase transitions inside an alphabetic token.
 * Normal words ("Houston", "McDonald", "TCEQ") have 0–3 transitions.
 * Bot strings ("EYvHBiQdLGSdrHGXA", "iGLUCElhIlampNUVZYr") have 5–12+ transitions.
 */
function countCaseTransitions(lettersOnly: string): number {
  let transitions = 0;
  for (let i = 1; i < lettersOnly.length; i++) {
    const prevIsUpper =
      lettersOnly[i - 1] >= "A" && lettersOnly[i - 1] <= "Z";
    const currIsUpper = lettersOnly[i] >= "A" && lettersOnly[i] <= "Z";
    if (prevIsUpper !== currIsUpper) {
      transitions++;
    }
  }
  return transitions;
}

const VALID_ENGLISH_5_CONSONANT_PATTERNS =
  /str|spr|spl|scr|sch|thr|chr|tch|nch|ngth|rch|rsh|rst|mph|lch|ckh/;

const VALID_ENGLISH_4_CONSONANT_PATTERNS =
  /sch|str|spr|spl|scr|thr|chr|tch|nch|rch|rsh|rst|mph|lch|ckh|ch|sh|th|ph|wh|ck|ng|nk|nd[lrs]|nt[lrs]|st[lrmn]|sk[lr]|sp[lr]|ld[rs]|lt[rs]|rt[ls]|rd[ls]|rk[ls]|rm[ls]|rn[ls]|lm[s]|ln[s]|lp[s]|lf[s]|lk[s]|mp[ls]|ct[s]|pt[s]|ft[s]/;

/**
 * Detects whether a single word token looks like random bot-generated ASCII gibberish.
 */
function isGibberishToken(rawToken: string): boolean {
  // Ignore URLs, emails, and numbers/codes with digits or hyphens (like "UL-2085", "TLS-450PLUS")
  if (
    rawToken.includes("@") ||
    rawToken.includes("http") ||
    rawToken.includes("/") ||
    /\d/.test(rawToken)
  ) {
    return false;
  }

  const letters = rawToken.replace(/[^A-Za-z]/g, "");
  if (letters.length < 5) return false;

  // 1. Alternating mixed-case entropy check:
  // e.g. "EYvHBiQdLGSdrHGXA" (17 chars, 8 case transitions) or "iGLUCElhIlampNUVZYr"
  const transitions = countCaseTransitions(letters);
  if (letters.length >= 7 && transitions >= 4) {
    return true;
  }
  // Multi-uppercase cluster sandwiched with lowercase: e.g. "iGLUCElh" or "EYvHBi"
  if (/[A-Z]{2,}[a-z]{1,3}[A-Z]{2,}/.test(letters)) {
    return true;
  }
  if (/[a-z][A-Z]{3,}[a-z]/.test(letters)) {
    return true;
  }

  // 2. Unbroken consonant cluster check (excluding real English compounds like "Armstrong", "strengths")
  const lower = letters.toLowerCase();
  const fiveConsonantMatches = lower.match(/[bcdfghjklmnpqrstvwxz]{5,}/g);
  if (
    fiveConsonantMatches &&
    fiveConsonantMatches.some(
      (cluster) => !VALID_ENGLISH_5_CONSONANT_PATTERNS.test(cluster),
    )
  ) {
    return true;
  }

  // Rare 4-consonant random clusters never found in real names/words (like "rmqw", "rlrk", "glcl")
  const fourConsonantMatches = lower.match(/[bcdfghjklmnpqrstvwxz]{4}/g);
  if (
    fourConsonantMatches &&
    fourConsonantMatches.some(
      (cluster) => !VALID_ENGLISH_4_CONSONANT_PATTERNS.test(cluster),
    )
  ) {
    return true;
  }

  // Impossible word-final consonant clusters (e.g. "Onirlirkn" ending in "rkn")
  if (/[bcdfghjklmpqrstvwxz][bcdfgjkpqtvxz]n$/.test(lower)) {
    return true;
  }

  // 3. Vowel starvation in words >= 4 letters (0 vowels) or >= 10 letters (< 12% vowels)
  const vowels = (lower.match(/[aeiouy]/g) || []).length;
  const vowelRatio = vowels / lower.length;
  if ((lower.length >= 4 && vowels === 0) || (lower.length >= 10 && vowelRatio < 0.12)) {
    return true;
  }

  return false;
}

/**
 * Checks a text field (fullName, companyName, siteScope, message)
 * for bot gibberish tokens.
 */
export function containsGibberish(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;

  const tokens = trimmed.split(/\s+/);
  for (const token of tokens) {
    if (isGibberishToken(token)) {
      return true;
    }
  }
  return false;
}
