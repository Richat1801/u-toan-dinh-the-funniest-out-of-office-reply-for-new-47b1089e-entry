// The Funniest Out-of-Office Reply for New Year's Day
//
// A small deterministic program: it holds a bank of original candidate
// one-sentence auto-replies, scores each one against the published judge
// brief, and writes the winner to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. A genuine one-sentence out-of-office reply for New Year's Day.
//   2. Laugh-out-loud funny, not merely clever or cheerful.
//   3. Winks at the auto-reply moment: the holiday, the inbox left alone,
//      the work waiting, or the sender's own plans.
//   4. A fresh angle instead of stock champagne and party jokes.
//   5. Tight one-line wording, no wasted setup.
// Plus the brief's nod: a line a real team would happily leave switched on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  line: string;
  // Hand-set comedy read for each line I wrote: how hard the twist lands
  // (0-10) and whether a real team could leave it switched on all day.
  punch: number;
  leaveOn: boolean;
}

// Twelve original candidates, each a single sentence, each trying a
// different angle on the auto-reply moment.
const CANDIDATES: Candidate[] = [
  {
    line: "I'm out for New Year's Day, so consider this my first completed resolution: replying to your email without actually being here.",
    punch: 9,
    leaveOn: true,
  },
  {
    line: "Thanks for writing on New Year's Day — I'm out, but this auto-reply showed up, which already makes it employee of the month.",
    punch: 9,
    leaveOn: true,
  },
  {
    line: "Thanks for emailing on New Year's Day; I'm out, but I've left this auto-reply in charge because it has the best attendance record on the team.",
    punch: 8,
    leaveOn: true,
  },
  {
    line: "Out of office for New Year's Day: my resolutions start tomorrow, so this email is officially last year's problem.",
    punch: 8,
    leaveOn: true,
  },
  {
    line: "I'm out celebrating New Year's Day, and this auto-reply has volunteered to disappoint you professionally until tomorrow.",
    punch: 7,
    leaveOn: false,
  },
  {
    line: "I'm away for New Year's Day, giving my inbox the day off too, though unlike me it will still be full when I return.",
    punch: 7,
    leaveOn: true,
  },
  {
    line: "Happy New Year — I'm out today, so this message will age gracefully in my inbox until tomorrow, unlike the rest of us.",
    punch: 7,
    leaveOn: true,
  },
  {
    line: "I'm out for New Year's Day, currently negotiating with last night's version of me about whose turn it is to answer emails.",
    punch: 8,
    leaveOn: false,
  },
  {
    line: "Out for New Year's Day: I promised myself less screen time this year, and this auto-reply is bravely taking the hit for me.",
    punch: 7,
    leaveOn: true,
  },
  {
    line: "I'm out today, so your email gets the full New Year's treatment: ignored with optimism and revisited tomorrow with regret.",
    punch: 7,
    leaveOn: false,
  },
  {
    line: "I'm away for New Year's Day; if this is urgent, my future self sends his apologies and asks why you emailed during his character development.",
    punch: 7,
    leaveOn: false,
  },
  {
    line: "I'm out for New Year's Day; this auto-reply will hold the fort until tomorrow, and it has never once asked for a raise.",
    punch: 7,
    leaveOn: true,
  },
];

// Stock angles the brief explicitly tells the judge to discount.
const STOCK = ["champagne", "party", "hangover", "confetti", "midnight kiss", "fireworks"];

// Markers that a line is really an out-of-office reply for the holiday.
const OOO_MARKERS = ["out", "away", "auto-reply", "out of office"];
const HOLIDAY_MARKERS = ["new year", "new year's day", "resolution"];

// Winks at the auto-reply moment itself.
const META_MARKERS = ["auto-reply", "this reply", "this email", "inbox", "tomorrow", "your email", "this message"];

function countHits(text: string, markers: string[]): number {
  const lower = text.toLowerCase();
  return markers.filter((m) => lower.includes(m)).length;
}

function sentenceCount(text: string): number {
  // One terminal punctuation mark at the end, none splitting the middle.
  const marks = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  return marks.length;
}

function score(c: Candidate): number {
  const line = c.line;
  let s = 0;

  // 1. Genuine one-sentence OOO reply for New Year's Day (gate-like weight).
  if (sentenceCount(line) === 1) s += 30;
  else s -= 60;
  if (countHits(line, OOO_MARKERS) > 0) s += 20;
  if (countHits(line, HOLIDAY_MARKERS) > 0) s += 20;
  if (line.length >= 1 && line.length <= 280) s += 10;
  else s -= 100;

  // 2. Funniness of the twist itself.
  s += c.punch * 6;

  // 3. Wink at the auto-reply moment, and speak to the sender who just
  //    triggered it — that direct address is what makes it feel like a
  //    real auto-reply rather than a standalone joke.
  s += Math.min(countHits(line, META_MARKERS), 3) * 5;
  if (/\b(you|your)\b/i.test(line)) s += 4;

  // 4. Fresh angle: penalise stock jokes.
  s -= countHits(line, STOCK) * 15;

  // 5. Tight wording: sweet spot roughly 90-150 chars; waste costs points.
  if (line.length >= 90 && line.length <= 150) s += 10;
  else if (line.length > 150) s -= Math.floor((line.length - 150) / 10);
  else s -= Math.floor((90 - line.length) / 15);

  // The brief's nod for a line a team would leave switched on.
  if (c.leaveOn) s += 6;

  return s;
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  let bestScore = score(best);
  for (const c of candidates.slice(1)) {
    const s = score(c);
    // Deterministic tie-break: higher score, then the shorter line.
    if (s > bestScore || (s === bestScore && c.line.length < best.line.length)) {
      best = c;
      bestScore = s;
    }
  }
  return best;
}

// Mirror the sealed gate before writing: UTF-8 text, 1-280 characters,
// not only white space, and (per the brief) exactly one sentence. Failing
// loudly here beats silently submitting an invalid line.
function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("entry is blank");
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} chars, outside 1-280`);
  }
  if (sentenceCount(line) !== 1) {
    throw new Error(`entry has ${sentenceCount(line)} sentences, want 1`);
  }
  if (line.includes("\n")) throw new Error("entry must be one line");
}

const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a) || a.line.length - b.line.length);
for (const c of ranked.slice(0, 3)) {
  console.log(`score ${score(c)} (${c.line.length} chars): ${c.line}`);
}

const winner = pickWinner(CANDIDATES);
validate(winner.line);
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner.line, "utf8");
console.log(`wrote ${winner.line.length} chars to ${outPath}: ${winner.line}`);
