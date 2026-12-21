/**
 * Learning Track lessons — chapter "naming".
 *
 * Split out of learningTrack.js on 2026-12-21 (content unchanged). The single
 * lessons file had grown past what one reviewable file should hold, and a
 * stray ",," in it left a hole in the list that crashed lesson lookup.
 * learningTrack.js assembles the chapters in order; the move-template notes
 * for authoring a lesson live at the top of that file.
 */
export const NAMING_LESSONS = [
  {
    id: "naming-a-feeling",
    chapter: "naming",
    conceptId: "affect-labeling",
    title: "Naming a feeling",
    transferLine: "the same move a musician makes naming a note by ear",
    intro:
      "The fastest way to take the edge off a feeling isn\u2019t to fix it or explain it. It\u2019s to name it \u2014 precisely, in one word. Let\u2019s do it once, right now.",
    workedExample:
      "Watch it once: someone feels a knot before a meeting. Instead of \u201cI\u2019m fine,\u201d they sit with it a beat and land on \u201capprehensive.\u201d The knot doesn\u2019t vanish \u2014 but it stops running the show. It has a name now, and a name is a handle.",
    rep: {
      kind: "word",
      prompt: "One word for what you feel right now. Not a sentence \u2014 one word.",
      placeholder: "one word",
    },
    drills: {
      foundation: [
        "Name the feeling under the feeling. You found one word \u2014 is there a quieter one beneath it?",
        "Name a feeling from earlier today that you let pass unnamed.",
      ],
      further: [
        "Name a feeling you usually avoid naming. The harder the word is to find, the more the rep is worth.",
        "Name a mixed state \u2014 two words for two things present at once.",
      ],
    },
    name: "That was affect labeling. You didn\u2019t analyze the feeling or argue with it \u2014 you put one precise word on it. That alone lowers the alarm: naming a state changes how your brain holds it.",
    runLive:
      "Next time something spikes today, before you do anything about it, put one word on it. That\u2019s the whole move in the wild.",
    notice:
      "The tell that it worked: a half-second of distance. The feeling is still there, but you\u2019re holding it instead of being held by it.",
    whenHard:
      "If no word fits, that\u2019s not failure \u2014 it\u2019s the signal you\u2019re in a blunt state. Pick the closest word anyway. Precision comes from reps, not from waiting for the perfect one.",
    deeperCut: {
      why: "Putting a feeling into words engages regions that down-regulate the alarm \u2014 naming is itself a brake. That\u2019s why it\u2019s the first move.",
      trap: "Naming can curdle into analyzing \u2014 explaining WHY you feel it. That\u2019s a different, slower operation. The rep is the word, not the essay.",
      when: "Best at the first spike, before the story forms. Later works too, but earlier is leverage.",
      pairsWith: "Pairs with Getting more precise \u2014 naming gets you a word; precision gets you the RIGHT word.",
    },
    levels: [
      "One word for an obvious feeling.",
      "One word for a feeling you\u2019d normally skip past.",
      "The precise word for a mixed or subtle state \u2014 found fast, under load.",
    ],
    transfer:
      "It\u2019s the same move underneath a lot of skill \u2014 a musician naming an interval by ear, a writer naming why a line falls flat. You can\u2019t work with what you can\u2019t name. Naming precisely is the first move in learning almost anything; you just ran it here, on yourself.",
    comeBack:
      "Come back in a few days \u2014 and don\u2019t re-read this. Try to recall the move from memory first: what was the one instruction? The little effort of pulling it back is what files it deeper. Re-reading feels easier and teaches less.",
  },
  {
    id: "getting-more-precise",
    chapter: "naming",
    conceptId: "feel-chips",
    title: "Getting more precise",
    transferLine: "the same skill as a sommelier telling \u201coaky\u201d from \u201ctannic\u201d",
    intro:
      "\u201cBad\u201d is a blunt instrument. The gap between \u201cbad\u201d and \u201coverwhelmed but not angry\u201d is the gap between spiraling and knowing what to do next. Let\u2019s sharpen one word.",
    workedExample:
      "Watch it once: \u201cI feel bad\u201d could be ten things. Someone sits with it a beat and finds \u201clet down.\u201d Suddenly there\u2019s a direction \u2014 because \u201clet down\u201d points at an expectation that wasn\u2019t met. \u201cBad\u201d pointed nowhere.",
    rep: {
      kind: "choice",
      prompt: "Think of the last time you felt off. Which is closest \u2014 or type a sharper one?",
      options: ["upset", "anxious", "overwhelmed", "let down"],
      allowOther: true,
      placeholder: "a sharper word",
    },
    drills: {
      foundation: [
        "Take the word you just picked and ask: is there a more exact one a notch over?",
        "Name the difference between two near-words \u2014 \u201canxious\u201d vs \u201coverwhelmed.\u201d What\u2019s actually different?",
      ],
      further: [
        "Find the word for a state you\u2019ve never named \u2014 one that usually just sits as \u201coff.\u201d First-time naming is the hardest, highest-value rep.",
        "Split one feeling into its parts. Most strong feelings are two or three things at once; name them separately.",
      ],
    },
    name: "That\u2019s granularity \u2014 making finer distinctions between states. People who can do it regulate better and reach less often for the easy, harmful exits. And it\u2019s trainable: every time you pick the sharper word, you get better at it.",
    runLive:
      "When you catch yourself with a blunt word today \u2014 \u201cfine,\u201d \u201cbad,\u201d \u201cstressed\u201d \u2014 trade it for one click sharper. That\u2019s the rep, done live.",
    notice:
      "The tell: the sharper word comes with information. \u201cOverwhelmed\u201d says there\u2019s too much; \u201clet down\u201d says an expectation broke. The right word points at what to do.",
    whenHard:
      "If you can\u2019t find a sharper word, you may not have the vocabulary yet \u2014 normal and fixable. Scan a list of feeling words and try each against the state. The vocabulary IS the skill.",
    deeperCut: {
      why: "Finer-grained labels give the brain more precise predictions to work with \u2014 which is why high granularity tracks with better regulation and fewer harmful exits.",
      trap: "Reaching for an intense word because it feels validating (\u201cdevastated\u201d when it\u2019s \u201cdisappointed\u201d). Precision means accurate, not dramatic.",
      when: "Most useful when a feeling is strong and vague at once \u2014 exactly when the blunt word does the most damage.",
      pairsWith: "Pairs with Naming a feeling \u2014 naming gets the handle, precision sharpens it to a point.",
    },
    levels: [
      "Trade a blunt word for a common precise one.",
      "Find a precise word for a subtle state.",
      "Name a mixed state in its parts \u2014 fast, while you\u2019re in it.",
    ],
    transfer:
      "It\u2019s the same skill as a sommelier telling \u201coaky\u201d from \u201ctannic,\u201d or an engineer telling \u201cslow\u201d from \u201cmemory-bound.\u201d Expertise in almost anything is mostly the precision of your distinctions. You just ran the rep that builds it on yourself.",
    comeBack:
      "Come back in several days and try to name three feelings more precisely from memory before you re-read anything. The recall is the rep \u2014 if it comes back slow, that slowness is the move working.",
  },
  {
    id: "check-the-hardware",
    chapter: "naming",
    conceptId: "bio-filter",
    title: "Check the hardware first",
    transferLine: "the same check a pilot runs before trusting an instrument",
    intro:
      "Before you trust a feeling as a fact about your life, check whether it\u2019s a fact about your body. A bleak mood on four hours of sleep is often just four hours of sleep. One check, right now.",
    workedExample:
      "Watch it once: someone reads their flat, hopeless afternoon as \u2018my work is going nowhere.\u2019 Then they notice they haven\u2019t eaten since morning. The hopelessness doesn\u2019t fully lift \u2014 but it stops being a verdict on their life and becomes a low-fuel reading. Different problem, different fix.",
    rep: {
      kind: "choice",
      prompt: "What\u2019s your hardware doing right now? Pick the closest.",
      options: ["under-slept", "hungry / low fuel", "wired / over-caffeinated", "in pain", "run-down", "all clear"],
      allowOther: false,
    },
    drills: {
      foundation: [
        "Take the feeling you came in with and ask: how much of this is the hardware you just named?",
        "Recall a recent \u2018everything is wrong\u2019 moment \u2014 what was your body doing that day?",
      ],
      further: [
        "Catch a feeling in real time today and run the hardware check before you act on it.",
        "Notice a feeling that ISN\u2019T explained by the hardware \u2014 that\u2019s the one worth working. The check tells you which is which.",
      ],
    },
    name: "That\u2019s the bio-filter \u2014 separating the software (what you\u2019re feeling about your life) from the hardware (what your body is running on). Misreading a depleted body as a permanent truth is one of the most common ways a feeling lies to you.",
    runLive:
      "Next time a feeling arrives heavy today, run the check before the story: slept? eaten? in pain? The check doesn\u2019t dismiss the feeling \u2014 it tells you what you\u2019re actually dealing with.",
    notice:
      "The tell: once you name the hardware, the feeling often loosens its grip on \u2018this is my life\u2019 and settles into \u2018this is my body right now.\u2019 That shift is the whole move.",
    whenHard:
      "If everything reads \u2018all clear\u2019 but the feeling\u2019s still strong, good \u2014 that\u2019s the signal it\u2019s real software, worth working with the other moves. The check isn\u2019t meant to explain everything away.",
    deeperCut: {
      why: "The body\u2019s state sets the baseline your brain interprets everything against \u2014 the same event lands differently fed vs starving, rested vs wrecked. Naming the hardware re-bases the read.",
      trap: "Using it to dismiss every feeling (\u2018I\u2019m just tired\u2019) and never working the real ones. The check sorts hardware from software; it doesn\u2019t delete software.",
      when: "First thing when a feeling seems bigger than the situation, or recurs at the same time of day \u2014 a clue it\u2019s a body rhythm.",
      pairsWith: "Pairs with Naming a feeling \u2014 name it, then check whether the body is the author.",
    },
    levels: [
      "Run the check after a feeling has already run you.",
      "Run it in the moment, before acting.",
      "Notice the body\u2019s contribution forming and re-base the read before the story even sets.",
    ],
    transfer:
      "It\u2019s the same check a pilot runs before trusting an instrument, or a good engineer runs before trusting a reading \u2014 is the gauge telling me about the world, or about the gauge? Knowing the difference between signal and instrument-error is most of good judgment, anywhere.",
    comeBack:
      "In a few days, before re-reading, recall the check from memory \u2014 what were the things you ask about? Pull the list back yourself; the small effort of recalling it is what makes it automatic when you need it.",
  },
];
