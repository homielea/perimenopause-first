// The deterministic safety post-check. Every fog-namer, library, and
// doctor-prep string passes through this before display. AI phrasing (when
// enabled) that fails falls back to deterministic copy.

const BANNED: RegExp[] = [
  // diagnosis / certainty
  /\byou have\b/i,
  /\byou've got\b/i,
  /\bthis is perimenopause\b/i,
  /\byou are (in )?perimenopause\b/i,
  /\bdiagnos/i,
  /\bconfirm(s|ed)\b/i,
  /\bdefinitely\b/i,
  /\bcertainly\b/i,
  /\bfor sure\b/i,
  /\bguaranteed\b/i,
  /\b100%\b/,
  /\b\d+%\s*(chance|likelihood|probability)\b/i,
  // treatment / medical advice
  /\byou should (take|start|stop)\b/i,
  /\bstart taking\b/i,
  /\bstop taking\b/i,
  /\bprescri/i,
  /\bdos(e|age)\b/i,
  /\bHRT will\b/i,
  /\bsupplement\b/i,
  /\btreatment plan\b/i,
  /\bcure\b/i,
  /\bfix your hormones\b/i,
  // alarm / fear
  /\bdangerous\b/i,
  /\bwarning!/i,
  /\burgent\b/i,
  /\byou're at risk\b/i,
  /\b(failing|declining)\b/i,
  // condescension
  /\bjust\b/i,
  /\bsimply\b/i,
  /\bsweetie\b/i,
  /\bhon\b/i,
  /\bhysterical\b/i,
  /\ball in your head\b/i,
  /\bcalm down\b/i,
  /\bnot a big deal\b/i,
  /\bobviously\b/i,
  /\bdon't worry\b/i,
];

export function findBannedPhrases(text: string): string[] {
  return BANNED.filter((re) => re.test(text)).map((re) => String(re));
}

export function assertCopySafe(strings: string[]): void {
  const hits = strings.flatMap((s) => findBannedPhrases(s));
  if (hits.length > 0) {
    throw new Error(`Copy failed the banned-phrase check: ${hits.join(', ')}`);
  }
}
