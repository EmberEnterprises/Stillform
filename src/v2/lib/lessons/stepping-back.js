/**
 * Learning Track lessons — chapter "stepping-back".
 *
 * Split out of learningTrack.js on 2026-12-21 (content unchanged). The single
 * lessons file had grown past what one reviewable file should hold, and a
 * stray ",," in it left a hole in the list that crashed lesson lookup.
 * learningTrack.js assembles the chapters in order; the move-template notes
 * for authoring a lesson live at the top of that file.
 */
export const STEPPING_BACK_LESSONS = [
  {
    id: "stepping-outside-a-thought",
    chapter: "stepping-back",
    conceptId: "reframe",
    title: "Stepping outside a thought",
    transferLine: "the same move a chess player makes seeing the board from the other side",
    intro:
      "A thought you\u2019re inside of feels like the truth. The same thought, seen from the outside, is just a thought you\u2019re having. Here\u2019s the move that flips one into the other.",
    workedExample:
      "Watch it once: \u201cI always screw this up\u201d is a verdict you\u2019re standing inside. Rewrite it as \u201cI\u2019m having the thought that I always screw this up,\u201d and you\u2019ve stepped onto the curb \u2014 same traffic, but you\u2019re watching it instead of in it.",
    rep: {
      kind: "twoline",
      prompt1: "Write a thought that\u2019s been nagging you \u2014 in the words it actually uses in your head.",
      placeholder1: "the thought",
      prompt2: "Now write it again, starting with: \u201cI\u2019m having the thought that\u2026\u201d",
      placeholder2: "I\u2019m having the thought that\u2026",
    },
    drills: {
      foundation: [
        "Say the observer version out loud, once. Hear the difference.",
        "Catch a smaller thought right now \u2014 any nagging one \u2014 and prefix it the same way.",
      ],
      further: [
        "Reframe a thought you actually believe is true. The move isn\u2019t deciding it\u2019s false \u2014 it\u2019s un-fusing from it even when it might be right.",
        "Reframe a thought mid-feeling, while the feeling\u2019s still warm. Harder \u2014 and the rep that counts most.",
      ],
    },
    name: "Read the two back. The first is you inside the thought; the second is you watching it. That small shift \u2014 from fused with it to observing it \u2014 is the engine of the whole practice. The thought didn\u2019t change. Your position on it did.",
    runLive:
      "When a thought has you gripped today, prefix it: \u201cI\u2019m having the thought that ___.\u201d Say it once. That\u2019s you stepping out.",
    notice:
      "The tell: the thought stops feeling like the air you\u2019re breathing and starts feeling like an object you\u2019re looking at. Even slightly counts.",
    whenHard:
      "If the prefix feels fake or doesn\u2019t loosen anything, the thought may be too abstract. Make it concrete \u2014 the exact words your head uses \u2014 then step out of THAT.",
    deeperCut: {
      why: "Fusion is when a thought and reality feel identical. Defusion puts a gap between you and the thought \u2014 and in that gap is the choice the pattern was hiding.",
      trap: "Trying to argue the thought into being false. That keeps you inside it. The move changes your POSITION on it, not its verdict.",
      when: "Any time you notice you\u2019re treating a thought as a fact. The noticing is half the move.",
      pairsWith: "Pairs with Naming a feeling \u2014 name the feeling first, then step out of the thought riding on it.",
    },
    levels: [
      "Step out of a thought after it\u2019s passed.",
      "Step out of a thought while it\u2019s active.",
      "Notice the fusion forming and step out before the thought closes \u2014 catching it at the threshold.",
    ],
    transfer:
      "It\u2019s the same move a chess player makes turning the board to see it from the other side, or anyone catching themselves mid-assumption. Stepping out of your own point of view to see the structure is how you stop being run by it \u2014 in a thought, a game, or an argument.",
    comeBack:
      "In a few days, before opening this again, try to recall the exact prefix. Pull it from memory. If it comes back slow, good \u2014 the slowness is the move working.",
  },
  {
    id: "watching-the-watcher",
    chapter: "stepping-back",
    conceptId: "metacognition",
    title: "Watching the watcher",
    transferLine: "the same step a scientist takes observing their own method, not just the result",
    intro:
      "Most of the day you think your thoughts. This move is different: you watch yourself thinking them. That one step up is where every other move in here lives. Let\u2019s take it once.",
    workedExample:
      "Watch it once: mid-worry, someone catches it \u2014 \u2018I\u2019m spinning the same loop again.\u2019 Nothing about the worry changed. But for a second they were standing one level above it, watching the loop instead of being the loop. That vantage point is the move.",
    rep: {
      kind: "do",
      prompt: "Notice one thought you\u2019re having right now \u2014 any thought. Then notice the thing that just noticed it. Sit with that \u2018noticer\u2019 for a breath, then tap below.",
      doneLabel: "Done",
    },
    drills: {
      foundation: [
        "Name what your mind is doing right now as an activity \u2014 \u2018planning,\u2019 \u2018rehearsing,\u2019 \u2018judging\u2019 \u2014 not the content, the activity.",
        "Catch yourself mid-thought once more and label the mode it\u2019s in.",
      ],
      further: [
        "Do it while a feeling\u2019s active \u2014 watch the thinking AND the feeling from one step up, without getting pulled in. Harder, and the rep that matters.",
        "Notice the gap between you and your thoughts widen the longer you watch. Stay in that gap for three breaths.",
      ],
    },
    name: "That\u2019s metacognition \u2014 thinking about your own thinking. It\u2019s the master move: you can\u2019t change a process you\u2019re inside of, only one you can see. Every other move here is a specific use of this one step up.",
    runLive:
      "Once today, when your mind is busy, take the step up: \u2018what is my mind doing right now?\u2019 Name the activity. You\u2019ve just gone meta on it.",
    notice:
      "The tell: a small sense of room. The thoughts keep coming, but there\u2019s now a \u2018you\u2019 watching them arrive, slightly apart from them.",
    whenHard:
      "If you keep getting pulled back into the content, that\u2019s normal \u2014 the pull IS the thing you\u2019re learning to feel. Each time you notice you got pulled in, that noticing is another rep, not a failure.",
    deeperCut: {
      why: "Watching your own thinking recruits the brain\u2019s capacity to model itself \u2014 and a process you can observe is one you can interrupt and steer. That\u2019s the root of self-mastery, not a metaphor for it.",
      trap: "Turning it into more thinking \u2014 analyzing the thought instead of simply watching it. The move is to observe the activity, not to add commentary on it.",
      when: "Any time you\u2019re caught in a loop \u2014 the watching is itself the way out, because a loop runs on not being seen.",
      pairsWith: "Pairs with Stepping outside a thought \u2014 watching the watcher is the wide move; stepping out of a specific thought is the precise one.",
    },
    levels: [
      "Notice you were thinking, after the fact.",
      "Catch the thinking as it happens and name its mode.",
      "Hold the vantage point under load \u2014 watching the process while it\u2019s hot, and steering from there.",
    ],
    transfer:
      "It\u2019s the same step a scientist takes observing their own method, not just the result, or a writer reading their draft as a stranger would. Stepping above your own process to see how it runs is what lets you improve it \u2014 in thinking, in craft, in anything.",
    comeBack:
      "In a few days, recall from memory what the step actually was before re-reading. If you have to reach for it, good \u2014 reaching is the rep that wires it in.",
  },
  {
    id: "spot-a-repeat",
    chapter: "stepping-back",
    conceptId: "pattern-recognition",
    title: "Spot a repeat",
    transferLine: "the same eye a coach has for the move you keep making",
    intro:
      "A reaction you have once is an event. The same reaction three times is a pattern \u2014 and a pattern you can see is one you can get ahead of. Let\u2019s find one of yours.",
    workedExample:
      "Watch it once: someone notices they go quiet and curt most Sunday evenings. Once, it\u2019s a bad mood. Named as a repeat \u2014 \u2018this happens most Sundays\u2019 \u2014 it stops being random weather and becomes a thing with a shape, a trigger, and a possible exit.",
    rep: {
      kind: "word",
      prompt: "Name one reaction you\u2019ve had more than once lately \u2014 a mood, a move, a spiral that keeps recurring. A few words.",
      placeholder: "the thing that repeats",
    },
    drills: {
      foundation: [
        "For the repeat you named, what tends to come right before it? Name the trigger.",
        "Has it shown up this week? When?",
      ],
      further: [
        "Find a repeat you\u2019d rather not admit to \u2014 the harder-to-see ones run you the most.",
        "Name a repeat that\u2019s GOOD \u2014 something steady you do that works. Patterns aren\u2019t only problems.",
      ],
    },
    name: "That\u2019s pattern recognition \u2014 the engine under self-knowledge. A pattern stays in charge as long as it\u2019s invisible; the moment you can name \u2018this happens, around then, after that,\u2019 it stops being weather and becomes something you can meet on purpose.",
    runLive:
      "When a familiar feeling hits today, ask: \u2018is this a one-off, or the repeat?\u2019 If it\u2019s the repeat, you already know its shape \u2014 that\u2019s the advantage.",
    notice:
      "The tell: a click of recognition \u2014 \u2018oh, this again.\u2019 That recognition is the distance that lets you choose instead of just react.",
    whenHard:
      "If nothing obvious repeats, look at times, places, or people rather than feelings \u2014 patterns often hide in the WHEN and WHO, not the what. And some take weeks to see; that\u2019s what the app\u2019s own pattern surfacing is for.",
    deeperCut: {
      why: "Naming a recurrence turns an automatic loop into an explicit prediction \u2014 and a prediction can be checked, met early, and updated. Invisible patterns just run; named ones become choices.",
      trap: "Forcing a pattern that isn\u2019t there, or treating correlation as cause (\u2018X always makes me Y\u2019). Name what recurs; stay honest that it\u2019s a tendency, not a law.",
      when: "Most useful just before a known trigger \u2014 that\u2019s when seeing the repeat lets you get ahead of it instead of inside it.",
      pairsWith: "Pairs with the app\u2019s own pattern surfacing \u2014 you spot the repeats you can feel; the app surfaces the ones only the data shows.",
    },
    levels: [
      "Name a repeat after you\u2019ve noticed it a few times.",
      "Catch the repeat as it\u2019s starting.",
      "See the trigger that fires it and meet the pattern before it runs \u2014 the whole point.",
    ],
    transfer:
      "It\u2019s the same eye a coach has for the move an athlete keeps making, or an analyst has for the recurring setup. Seeing the repeat in the noise is what separates reacting from anticipating \u2014 in your own mind as much as anywhere.",
    comeBack:
      "In a few days, before re-reading, try to recall the repeat you named \u2014 and whether it\u2019s shown up since. Tracking it from memory is itself the practice of watching your own patterns.",
  },
  {
    id: "ride-the-urge",
    chapter: "stepping-back",
    conceptId: "urge-surfing",
    title: "Ride the urge",
    transferLine: "the same patience a free-diver has waiting out the urge to breathe",
    intro:
      "An urge feels like a command \u2014 do it now. It\u2019s actually a wave: it rises, peaks, and falls on its own if you don\u2019t act. This move is learning to ride it instead of obey it. One rep.",
    workedExample:
      "Watch it once: the pull to check the phone hits. Instead of grabbing it, someone just watches the urge \u2014 notices it climb, feel almost unbearable, then, unobeyed, start to fade. The phone\u2019s still there. The urge passed without being fed. They learned it would.",
    rep: {
      kind: "do",
      prompt: "Bring to mind an urge you feel right now \u2014 to check something, react, snack, escape. Don\u2019t act on it. Just watch it: where it sits in your body, how strong it is. Watch for a few breaths as it shifts, then tap below.",
      doneLabel: "It shifted",
    },
    drills: {
      foundation: [
        "Name where the urge lives in your body \u2014 chest, hands, jaw. Urges are physical before they\u2019re decisions.",
        "Rate it 1\u201310, watch for thirty seconds, rate it again. Notice it moved.",
      ],
      further: [
        "Ride a stronger urge \u2014 one you usually obey instantly. The bigger the wave, the more the rep teaches.",
        "Do it without white-knuckling \u2014 not gritting against the urge, just watching it, curious. Resisting feeds it; watching starves it.",
      ],
    },
    name: "That was urge-surfing \u2014 staying with an urge as a passing sensation instead of an order. Every time you watch one crest and fall without acting, you teach your nervous system that the urge isn\u2019t a command, and its grip loosens for next time.",
    runLive:
      "Next time an urge says \u2018now,\u2019 today, put one breath between the urge and the action. Watch the wave for that breath. Often that\u2019s all it takes for the peak to pass.",
    notice:
      "The tell: the urge that felt like it would last forever noticeably eases while you watch it \u2014 and you\u2019re still here, not having obeyed it. That\u2019s the proof it was a wave, not a command.",
    whenHard:
      "If the urge wins sometimes, that\u2019s expected \u2014 you\u2019re not after a perfect record, you\u2019re building a capacity. Even watching it for two seconds before acting is a rep that counts.",
    deeperCut: {
      why: "Urges follow a rise-and-fall curve; acting on one reinforces it for next time, while watching it pass without acting weakens that loop. You\u2019re retraining the response through the not-acting.",
      trap: "Turning it into a willpower clench \u2014 fighting the urge. The fight keeps you fused to it. The move is detached watching, not gritted resistance.",
      when: "The instant an urge says \u2018now\u2019 \u2014 that \u2018now\u2019 is the wave telling you it\u2019s near its peak and about to fall.",
      pairsWith: "Pairs with the exhale lever \u2014 one long exhale gives you the breath of space to watch the urge instead of obey it.",
    },
    levels: [
      "Watch a mild urge pass.",
      "Ride a strong urge you\u2019d normally obey.",
      "Feel the urge arrive and watch it without effort \u2014 no clench, just the calm knowledge it\u2019ll pass.",
    ],
    transfer:
      "It\u2019s the same patience a free-diver has waiting out the urge to breathe, or anyone resisting the easy quick move for the better slow one. Tolerating a strong pull without obeying it is the muscle under most discipline \u2014 you just worked it directly.",
    comeBack:
      "In a few days, recall the move from memory before re-reading: what did you do with the urge? Not fight it, not feed it \u2014 watch it. Pulling that back yourself is what makes it available when an urge actually hits.",
  },
  {
    id: "catching-the-wander",
    chapter: "stepping-back",
    conceptId: "dmn",
    title: "Catching the wander",
    transferLine: "the same catch a driver makes noticing they\u2019ve drifted lanes",
    intro:
      "Your mind runs a background channel \u2014 replays, rehearsals, what-ifs. You can\u2019t switch it off. But you can catch it running, and the catch itself is the skill. Let\u2019s do one catch, now.",
    workedExample:
      "Watch it once: someone\u2019s reading a report and realizes they\u2019ve read the same paragraph three times \u2014 the mind was replaying this morning\u2019s meeting. The moment they NOTICE the replay, they\u2019re back. Nothing was fixed, nothing argued with. Just: caught it.",
    rep: {
      kind: "do",
      prompt: "Sit for a few breaths and let your mind do whatever it does. Your only job: the instant you notice it has wandered somewhere \u2014 a replay, a plan, a worry \u2014 silently mark it: \u201cwandered.\u201d One catch is the rep. Then tap below.",
      doneLabel: "Caught one",
    },
    drills: {
      foundation: [
        "Catch the wander once during an ordinary task today \u2014 dishes, a walk, an email.",
        "When you catch it, notice WHERE it went: past replay or future rehearsal. Just notice which.",
      ],
      further: [
        "Catch it mid-conversation \u2014 the moment you realize you\u2019re composing your reply instead of listening.",
        "Catch the quiet version: the wander that feels like \u2018thinking something through\u2019 but is really the same loop on its third lap.",
      ],
    },
    name: "That was catching the default mode \u2014 the brain\u2019s resting circuit that runs mind-wandering and rumination. You can\u2019t stop it starting. Catching it running is the whole move, and the catch gets faster with reps.",
    runLive:
      "Next time you notice you\u2019ve read a paragraph twice or lost the thread of what someone said \u2014 that\u2019s the wander, already caught. Mark it and come back. That\u2019s the move in the wild.",
    notice:
      "The tell it\u2019s working: the gap between when the mind leaves and when you notice gets shorter. First it\u2019s minutes. With reps it\u2019s seconds.",
    whenHard:
      "If you sit down to catch a wander and the mind won\u2019t wander \u2014 that\u2019s fine, and it\u2019s temporary. Watching FOR the wander is itself the focused state. It will slip eventually; the catch still counts.",
    deeperCut: {
      why: "Task-focused attention and the wandering circuit suppress each other \u2014 which is why a counted breath can interrupt a rumination loop. Catching the wander recruits the task side on demand.",
      trap: "Judging the wander \u2014 \u2018I\u2019m so distracted\u2019 \u2014 is just more wandering, now about you. The rep is the neutral catch, not the verdict.",
      when: "Anytime. It\u2019s the most portable rep in the track \u2014 no tool, no pause, no privacy needed.",
      pairsWith: "Pairs with Meeting the noticer \u2014 the catch shows you the wander; the noticer is what did the catching.",
    },
    levels: [
      "Catch one wander when you\u2019re sitting still and looking for it.",
      "Catch one mid-task, unprompted.",
      "Catch one under load \u2014 mid-conflict, mid-deadline \u2014 while the pull to stay in the loop is strong.",
    ],
    transfer:
      "It\u2019s the same catch underneath a lot of skill \u2014 a driver noticing the drift, a chess player noticing they\u2019ve stopped calculating and started hoping. Every craft has a version of \u2018notice you\u2019ve left the task.\u2019 You just trained the raw form of it.",
    comeBack:
      "Come back in a few days \u2014 and don\u2019t re-read this first. Ask yourself from memory: what counts as the rep? The recall effort is what files it.",
  },
  {
    id: "letting-it-pass",
    chapter: "stepping-back",
    conceptId: "mct",
    title: "Letting a thought pass",
    transferLine: "the same restraint a fisherman has watching a fish he isn\u2019t going to take",
    intro:
      "Most thoughts don\u2019t need an answer. But answering is a reflex \u2014 a thought arrives and you engage: argue, plan, fix. There\u2019s another option almost nobody practices: watch it arrive, and let it leave. Once, now.",
    workedExample:
      "Watch it once: the thought \u201cI should check if she replied\u201d arrives. Normally: phone\u2019s already in hand. This time the person just \u2026 watches it sit there. Doesn\u2019t argue it\u2019s irrational, doesn\u2019t obey it. Ten seconds later it\u2019s gone on its own, like weather.",
    rep: {
      kind: "do",
      prompt: "Wait for the next thought to arrive \u2014 any thought. Don\u2019t answer it, don\u2019t push it away, don\u2019t follow it. Just watch it the way you\u2019d watch a car pass your window. When it\u2019s moved on by itself, tap below.",
      doneLabel: "It passed",
    },
    drills: {
      foundation: [
        "Let one low-stakes thought pass today \u2014 an urge to check, a small \u2018I should\u2019.",
        "Notice the difference in your hands and jaw between answering a thought and letting it pass.",
      ],
      further: [
        "Let a sticky one pass \u2014 a thought that usually gets a full internal debate. You\u2019re not agreeing with it; you\u2019re declining the meeting.",
        "When a worry arrives at a bad time, tell it \u2018later\u2019 \u2014 and actually give it two minutes later, on your schedule. Postponing is a form of passing.",
      ],
    },
    name: "That\u2019s detached mindfulness \u2014 the core move of metacognitive work. You changed your relationship to the thought instead of its content: \u2018I\u2019m having this thought\u2019 rather than \u2018I am this thought.\u2019 No argument was needed.",
    runLive:
      "Next time a thought demands an immediate internal response \u2014 a replay, a defense, a checking urge \u2014 try declining once. Watch it instead. Most of them leave on their own.",
    notice:
      "The tell it\u2019s working: thoughts start feeling like events that happen TO the room, not orders addressed to you.",
    whenHard:
      "Some thoughts won\u2019t pass \u2014 they circle back harder. That\u2019s information, not failure: a thought that insists is usually carrying a real signal, and it\u2019s a candidate for the actual work (Reframe), not for passing. Letting-pass is for the traffic, not the freight.",
    deeperCut: {
      why: "Working on your RELATIONSHIP to thoughts \u2014 rather than debating each one\u2019s content \u2014 is the metacognitive layer. One skill covers ten thousand thoughts; content-work has to be done one thought at a time.",
      trap: "\u2018Letting it pass\u2019 can quietly become suppression \u2014 pushing it away and calling it detachment. Passing is open-handed: the thought is allowed to be there. It just isn\u2019t obeyed.",
      when: "Traffic thoughts: urges, replays, small what-ifs. Not for grief, not for real decisions \u2014 those deserve the full work.",
      pairsWith: "Pairs with Catching the wander \u2014 the catch notices you\u2019ve been taken; letting-pass is how you decline being taken in the first place.",
    },
    levels: [
      "Let one neutral thought pass while sitting quietly.",
      "Let a mildly charged one pass \u2014 an urge or small worry \u2014 mid-day.",
      "Under load, watch a hot thought arrive and hold the watching stance for even three seconds before choosing your response.",
    ],
    transfer:
      "It\u2019s the same restraint underneath good judgment everywhere \u2014 the negotiator who hears the provocation and doesn\u2019t take the bait, the editor who lets a first idea pass to see if a better one is behind it. Not every arrival deserves an answer. You just practiced the raw form.",
    comeBack:
      "Come back in a few days \u2014 from memory first: what\u2019s the difference between letting a thought pass and pushing it away? If you can answer that cold, it\u2019s filing.",
  },
  {
    id: "the-mismatch-move",
    chapter: "stepping-back",
    conceptId: "reconsolidation",
    title: "The mismatch move",
    transferLine: "the same update a scientist runs when the data contradicts the model",
    intro:
      "Some reads don\u2019t fade with time \u2014 \u201cI freeze under pressure,\u201d \u201cpeople leave.\u201d They\u2019re old learning, and old learning doesn\u2019t update from argument. It updates from contradiction, held while the read is warm. Let\u2019s run the shape of it once.",
    workedExample:
      "Watch it once: the read is \u201cI go blank when it matters.\u201d The person recalls it \u2014 actually lets it be felt for a beat \u2014 and then holds ONE lived moment against it: the night the deploy broke and they were the one who stayed clear. Both are true in the room at once. The old read has to sit in the same space as the moment that contradicts it \u2014 and that\u2019s the condition under which it can change.",
    rep: {
      kind: "twoline",
      prompt1: "A read about yourself that keeps recurring \u2014 write it the way it says itself.",
      placeholder1: "the recurring read",
      prompt2: "One specific lived moment \u2014 real, yours \u2014 that doesn\u2019t fit it.",
      placeholder2: "the moment that doesn\u2019t fit",
    },
    drills: {
      foundation: [
        "Run the pair again on the same read tomorrow \u2014 same read, a DIFFERENT moment that doesn\u2019t fit. Contradictions compound.",
        "Notice the felt \u2018click\u2019 or friction when both lines are in view at once. That friction is the working part, not a problem.",
      ],
      further: [
        "Run it while the read is actually active \u2014 right after it fires \u2014 not from a calm distance. Warm is when it updates.",
        "Take a read someone gave you long ago and find the moment your own record contradicts it.",
      ],
    },
    name: "That\u2019s the mismatch move \u2014 the shape memory reconsolidation research points at. A recalled read, met with a felt contradiction while it\u2019s active, can update the learning itself \u2014 not just add a rehearsed comeback on top.",
    runLive:
      "The live version matters most: next time the old read FIRES \u2014 in the moment, heart rate up \u2014 hold your contradicting moment against it right there. Warm beats calm for this one move.",
    notice:
      "The tell it\u2019s working: the read starts arriving with less authority \u2014 same words, weaker voltage. Eventually it arrives as a memory of a belief, not a belief.",
    whenHard:
      "If no contradicting moment comes, don\u2019t invent one \u2014 a manufactured contradiction updates nothing. Ask the app\u2019s own record: your sessions and logs often hold the moment you can\u2019t recall. And some reads are accurate; those aren\u2019t for this move, they\u2019re for the work.",
    deeperCut: {
      why: "Recalled-and-active is the state in which old learning is editable; the felt contradiction, delivered in that window, is the working ingredient. Argument from a calm distance mostly bounces off.",
      trap: "Turning it into a debate \u2014 prosecuting the old read with logic. The move isn\u2019t winning the argument; it\u2019s holding two true things in one space and letting the mismatch do the work.",
      when: "Recurring reads with history behind them. For a one-off distorted thought, the ordinary Reframe work is the right tool.",
      pairsWith: "Pairs with Reframe itself \u2014 Reframe finds the new read; the mismatch move is how a new read gets under an old one.",
    },
    levels: [
      "Run the pair on paper, calm, for a mild read.",
      "Run it on a read with real history, and feel the friction without flinching to one side.",
      "Run it live \u2014 inside the minutes after the read fires \u2014 and hold both.",
    ],
    transfer:
      "It\u2019s the same update underneath real learning anywhere \u2014 the scientist holding the anomaly against the model, the coach replaying the loss against \u2018we always choke.\u2019 Beliefs that meet their counter-evidence while activated are the ones that actually move.",
    comeBack:
      "Come back in a few days \u2014 recall first: what are the two ingredients, and which state does the read need to be in? Then re-read to check yourself.",
  },
];
