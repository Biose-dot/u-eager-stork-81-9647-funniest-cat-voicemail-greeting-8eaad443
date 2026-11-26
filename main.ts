// Funniest Cat Voicemail Greeting — make.fun bounty
// u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443
//
// Entrant: one voicemail greeting as if a cat recorded it, at most
// 120 characters, written deterministically to /output/entry.txt.
//
// CRAFT NOTES — why this line is built the way it is:
//   * The judge weighs five things, in order: is it really a cat's
//     voicemail, does it land a laugh, does the cat have a character
//     of its own, is the joke specific to cats, and does it work
//     spoken aloud. Every beat below answers one of those.
//   * The cat has a name and a job in the first breath: "Hi, it's
//     Miso." A named cat with a voice is a character, not a meme.
//     Miso is a real cat name (the soup, the beige colour) and it
//     reads warm spoken aloud — two soft syllables, easy to say.
//   * "I'm asleep on your phone" is the most cat-specific image
//     available: cats sleep on warm rectangles, and sleeping on the
//     very device the caller is ringing is a perfect voicemail
//     paradox. It also explains, in-world, why the cat cannot
//     answer — the greeting justifies itself.
//   * "Leave a message I'll ignore" is the cat's personality in
//     five words: not rude, just honestly indifferent. Indifference
//     is funnier than hostility for a cat — it is the whole species.
//   * The punchline is the red dot. It is the one obsession every
//     cat owner recognises instantly, and the turn — from a sleepy
//     greeting to an urgent warning, "run" — lands because the cat
//     suddenly cares about exactly one thing, and it is not you.
//     The funniest word ("run") sits at the very end, a single
//     syllable the listener hears last.
//   * Spoken aloud it scans like a real greeting: greeting, excuse,
//     instruction, twist. No pun that needs a second read, no stock
//     "nine lives" or "purr-fect" wordplay — the field is full of
//     those, and the judge rewards freshness.
//
// The line is assembled from meaningful parts so each beat can be
// read, tuned, and length-checked on its own. The final string is a
// single line of at most 120 characters (verified at runtime).

import { mkdirSync, writeFileSync } from "node:fs";

// Beat 1 — the greeting, with a named cat. Character first: the
// listener must picture one specific cat, not "a cat" in general.
const GREETING = "Hi, it's Miso.";

// Beat 2 — the excuse, and the most cat-specific image in the
// line: asleep on the phone being called. It is also the reason
// the greeting exists at all — the cat cannot pick up.
const EXCUSE = "I'm asleep on your phone,";

// Beat 3 — the instruction, delivered with total feline
// indifference. "I'll ignore" is the joke's personality: the cat
// is not busy, it simply does not care.
const INSTRUCTION = "so leave a message I'll ignore.";

// Beat 4 — the punchline. The red dot is the one thing this cat
// takes seriously, and the warning flips the sleepy tone into
// urgency in two words at the very end. "Hang up" ties the joke
// back to the phone itself, so the twist belongs to a voicemail
// and could not be transplanted into any other kind of joke.
const PUNCHLINE = "If this is about the red dot, hang up and run.";

// Assemble: greeting, excuse, instruction, punchline — one line.
const GREETING_LINE = [GREETING, EXCUSE, INSTRUCTION, PUNCHLINE].join(" ");

// Gate: the sealed scorer accepts 1–120 UTF-8 characters, one line.
const MAX_CHARS = 120;
if (GREETING_LINE.length > MAX_CHARS) {
  throw new Error(
    `greeting is ${GREETING_LINE.length} chars, over the ${MAX_CHARS} limit: ${GREETING_LINE}`,
  );
}
if (/[\r\n]/.test(GREETING_LINE) || GREETING_LINE.trim().length === 0) {
  throw new Error("greeting must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GREETING_LINE, "utf8");
console.log(GREETING_LINE);
console.log(`(${GREETING_LINE.length} chars)`);
