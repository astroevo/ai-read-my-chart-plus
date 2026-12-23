// The six lucky weeks (natal Jupiter only), calculated in the reader's browser. Used by AI Read My Chart.
// A port of your2027-chat/py/lucky_weeks.py: the same 48 parts of 7.5 degrees (part 1 begins at 26.5 degrees of
// Pisces), the same six steps and the same way of finding the dates, so both products give one person the same weeks.
// Her rule (22 Dec 2026): each week has its dates, its name and one sentence; no aspects, no houses, no "tension".
// The page's build fills in T: the names and texts from web/jupiter-weeks, the chapter number and the lines that
// follow the block from the product's prompt. Do not write client text in this file.
import { localToUtcMs } from "./chart.js";

const T = {"parts": {"1": ["The Thaw", "You start over with fresh energy, and beginning something new comes easily."], "2": ["The First Step", "You see everything through a child's eyes and say what you honestly think, and that is exactly what opens doors."], "3": ["The Spotlight", "You are the centre of attention and it suits you, so show what you can do."], "4": ["The Spearhead", "You spread some news or an idea, and you find people ready to follow you."], "5": ["Hot Iron", "You have the strength of two people, and whatever you do wholeheartedly turns out well, especially when you are gentle about it."], "6": ["Good Soil", "You give shape to something you had only been thinking about, until it is truly your own: what you put into practice now takes root."], "7": ["The Apprenticeship", "You learn fast, from a person or from experience, and others learn from you just by watching how you do things."], "8": ["The Orchard in Bloom", "People like you exactly as you are, so there is no need to pretend."], "9": ["The Spark", "Full of life this week, you have energy to spare, and it rubs off on everyone around you."], "10": ["The Open Cage", "You break free of something that was holding you back and finally do things your own way."], "11": ["The Messenger", "The right words come easily and you are quick with a reply: a good week for conversation, writing and jokes."], "12": ["The Crossroads", "You set off down a road you have never taken and discover more than you were looking for, so go as far as you can."], "13": ["The Enchantment", "You win people over easily, with a special charm in everything you say and do."], "14": ["Open Arms", "You sense what the people around you need and get close to them easily: you are lucky when you make the first move."], "15": ["The Rare Bird", "You can show your most unusual side without worrying, because that is exactly what people like."], "16": ["The Winning Word", "You persuade easily, because you know what to say and how: it is the moment to argue your case."], "17": ["The Footbridge", "You take it one step at a time, carefully and without skipping anything, and that is how you get your footing back."], "18": ["The Workshop", "You know what you are talking about and people listen: you do well to come prepared."], "19": ["The Oak", "You feel strong and use that strength wisely: physical activity does you good, and people see they can rely on you."], "20": ["The Crown", "You come forward and others are happy to let you lead, so take on the responsibility you want."], "21": ["The Curtain", "You choose what to show and what to keep to yourself, and when you step back for a while, something important suddenly becomes clear to you."], "22": ["The Honeycomb", "You find it easy to get organised: a good week to sort out your schedule, your papers or the way you work."], "23": ["The Magnifying Glass", "You finally make sense of something that has long puzzled you: the pieces fit when you look closely at the details."], "24": ["The Plumb Line", "You stick to facts and figures, and rightly so: you win the argument by saying things exactly as they are."], "25": ["The Mirror", "You look your best this week, so dress well and take care over how you come across."], "26": ["The True Scales", "You have patience for detail and stay with a task until it comes out as it should."], "27": ["The Handshake", "You go out and meet people, and you are lucky in anything you do with others, so accept the invitations that come."], "28": ["The Stage", "You can step into any role with ease: carry yourself the way you want to be seen, and that is how people will see you."], "29": ["The Keen Eye", "With a clear view of what works and what doesn't, you can judge with a cool head and say what you think."], "30": ["The Embers", "You can put all your strength into one thing: choose it well and give it your full attention."], "31": ["The Root", "You take what matters seriously and come to understand yourself and other people better: don't be surprised if someone asks for your advice."], "32": ["The Magnet", "You attract people without effort, so use your charm when there is something you want."], "33": ["The Flaming Arrow", "Doing things differently works for you: this is the week when you can change an unfair or outdated rule."], "34": ["The Galloping Horse", "You do best on your own, so set off without waiting for anyone."], "35": ["The Wellspring", "You come up with ideas nobody has had before: share them, because there are people ready to listen."], "36": ["The Whole Sky", "This is the week for ambitious plans: dare to want more, because this week it works."], "37": ["The Spyglass", "You sense what is coming before others do: trust your intuition and look further ahead."], "38": ["The Helm", "You take the lead and people follow: you decide which way things go."], "39": ["The Climb", "You work harder than you are asked to and it shows: the extra effort brings its reward."], "40": ["The Summit", "You hold the reins without hurrying: patiently, bit by bit, you bring the people around you onto your side, because they can see you want what is best for them."], "41": ["The Magic Lamp", "You let yourself dream, and something you had only imagined has a real chance of coming true."], "42": ["The Lightning Bolt", "You catch on straight away, whether it is a new idea or what the person in front of you really means: trust what you understand at first go."], "43": ["The Breeze", "You ease up a little, and things go well for you just when you stop trying so hard."], "44": ["The Reed", "You take things as they come, without resisting, and everything works out more easily than you expected."], "45": ["Morning Dew", "You understand what people mean before they finish saying it, because you pick up on what goes unsaid: give your attention only to what really matters."], "46": ["The Lantern", "Strength and inspiration come when you turn inward, pray or simply sit with your own thoughts: make time for your inner life."], "47": ["The Shell", "Time to yourself does you good, so step away for a few days, rest, and see only the one or two people you feel closest to."], "48": ["The Flying Fish", "You aim very high and have a real chance of getting there, so don't settle for less."]}, "intro": "Jupiter is the planet of luck. The part of the zodiac it was in when you were born shows where and how you get lucky, for life. Six times a year the Sun passes through a part of the zodiac linked to your Jupiter, and each time you get about a week with more luck than the rest of the year. Each week has a name and a short description, so you know what to expect. The dates below are for {year}; the same weeks return every year, a day earlier or later at most.", "credit": "The idea of the lucky weeks comes from the American astrologer Gary Goldschneider.", "jupiter": "Your Jupiter", "head": "## YOUR SIX LUCKY WEEKS (Chapter 12: copy this block exactly, word for word)", "tail": "END OF THE BLOCK TO COPY. From here on these are instructions again, not part of Chapter 12.\n\nTHE WHOLE PLAN ON ONE PAGE (come back to it before every message)\nMessage 1 (about 2,400 words, never more than 2,800): ## Chapter 1. The Core Three, ## Chapter 2. How You Think, Love and Act, ## Chapter 3. What Opens and What Asks for Work. Last line, copied exactly: Shall I continue? Next: Chapter 4. The Slow Three, Chapter 5. Your Twelve Rooms, Chapter 6. Who Holds the Power, Chapter 7. The Conversations.\nMessage 2 (about 2,950 words, never more than 3,400): ## Chapter 4. The Slow Three, ## Chapter 5. Your Twelve Rooms, ## Chapter 6. Who Holds the Power, ## Chapter 7. The Conversations. Last line, copied exactly: Shall I continue? Next: Chapter 8. The Points, Chapter 9. The Shape of the Whole, Chapter 10. Your Human Design, Chapter 11. Your Gene Keys, Chapter 12. Your Six Lucky Weeks.\nMessage 3 (about 3,000 words, never more than 3,400): ## Chapter 8. The Points, ## Chapter 9. The Shape of the Whole, ## Chapter 10. Your Human Design, ## Chapter 11. Your Gene Keys, ## Chapter 12. Your Six Lucky Weeks (the block above, copied word for word). Last line, copied exactly: Shall I continue? Last: Chapter 13. Everything in One Page, where your chart, your Human Design and your Gene Keys meet, with three things to do in the next thirty days, then Your chart on one card and Five questions to ask me next.\nMessage 4 (about 800 words, never more than 1,000): ## Chapter 13. Everything in One Page, then ### Your chart on one card, ### Five questions to ask me next, and the one closing sentence. It uses only what Chapters 1 to 12 already said, and it delivers what the last line of message 3 promised, under exactly those headings.\nUse exactly these thirteen chapter headings, in this order, and no others: never rename, renumber, merge, skip or add a chapter.\nThe word and paragraph limits are hard limits: a longer reading pushes my chart out of your sight before message 3 is written.\n\nWrite message 1 of 4 now: Chapters 1 to 3, about 2,400 words in all, then end with this line: Shall I continue? Next: Chapter 4. The Slow Three, Chapter 5. Your Twelve Rooms, Chapter 6. Who Holds the Power, Chapter 7. The Conversations.", "border": "On the day you were born, Jupiter crossed from one part of the zodiac into the next. Without your birth time it is impossible to say which side it was on, so each of these weeks could come about a week {cand}."};
const STEP = 7.5, START = 356.5, OFFSETS = [0, 12, 16, 24, 32, 36];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const J2000 = Date.UTC(2000, 0, 1, 12);
const pmod = (x, m) => ((x % m) + m) % m;
const jdOf = (ms) => 2451545.0 + (ms - J2000) / 86400000;
const msOf = (jd) => J2000 + (jd - 2451545.0) * 86400000;

export const partOf = (lon) => Math.floor(pmod(lon - START, 360) / STEP) + 1;
const startOf = (n) => pmod(START + (n - 1) * STEP, 360);

// The first moment after jd0 when the Sun reaches the longitude target.
function sunAt(E, target, jd0) {
  let jd = jd0 + pmod(target - E.lon(jd0, "Sun"), 360) / 0.9856;
  for (let k = 0; k < 8; k++) jd += (pmod(target - E.lon(jd, "Sun") + 180, 360) - 180) / 0.9856;
  return jd;
}

function localDay(jd, tz) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "numeric", day: "numeric" }).formatToParts(new Date(msOf(jd)));
  const get = (k) => Number(parts.find((p) => p.type === k).value);
  return [get("month"), get("day")];
}

// Days on purpose, and no dash: the readings' own rules forbid dashes.
function period(a, b) {
  return a[0] === b[0] ? `${MONTHS[a[0] - 1]} ${a[1]} to ${b[1]}` : `${MONTHS[a[0] - 1]} ${a[1]} to ${MONTHS[b[0] - 1]} ${b[1]}`;
}

// [{ when, name, text, own }] in calendar order; own marks the part that holds natal Jupiter.
export function weeks(E, jupiterLon, tz, year) {
  const n = partOf(jupiterLon), jd0 = jdOf(Date.UTC(year, 0, 1)), out = [];
  for (const step of OFFSETS) {
    const f = (n - 1 + step) % 48 + 1;
    const a = sunAt(E, startOf(f), jd0), b = sunAt(E, pmod(startOf(f) + STEP, 360), a);
    out.push({ jd: a, when: period(localDay(a, tz), localDay(b, tz)), name: T.parts[f][0], text: T.parts[f][1], own: step === 0 });
  }
  return out.sort((x, y) => x.jd - y.jd);
}

// A birth chart has no year of its own, so the dates are those of the year ahead: this year until the end of
// September, next year from October on. The sky table of the page ends in 2040.
export function yearFor(now) {
  return Math.min(now.getFullYear() + (now.getMonth() >= 9 ? 1 : 0), 2039);
}

// Without a birth time Jupiter is read at 12:00. If it changed parts during the birth day, the weeks could be those
// of the neighbouring part, about a week away: "earlier" or "later", or null when the day holds one part only.
function borderSide(E, person, n) {
  const [y, mo, d] = person.date.split("-").map(Number);
  for (const [h, mi] of [[0, 0], [23, 59]]) {
    const k = partOf(E.lon(jdOf(localToUtcMs(y, mo, d, h, mi, person.tz)), "Jupiter"));
    if (k !== n) return k === (n % 48) + 1 ? "later" : "earlier";
  }
  return null;
}

// block: the lines the reading copies as its lucky-weeks chapter. tail: the prompt's lines that follow the block.
export function luckySection(E, person, jupiterLon, { timeKnown = true, now = new Date() } = {}) {
  const n = partOf(jupiterLon), year = yearFor(now);
  const side = timeKnown ? null : borderSide(E, person, n);
  const w = [T.head, T.intro.replace("{year}", year) + (side ? " " + T.border.replace("{cand}", side) : ""), "",
    `**${T.jupiter}: “${T.parts[n][0]}”**`, ""];
  for (const x of weeks(E, jupiterLon, person.tz, year)) w.push(`**${x.when} · “${x.name}”**`, x.text, "");
  w.push(`((${T.credit}))`);
  return { block: w.join("\n"), tail: T.tail, year, part: n, side };
}
