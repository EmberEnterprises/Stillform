# Stillform — State Page

**Rule (Arlin + Claude, 2026-12-21):** every line carries the date it was last checked and how. Anything older than 7 days is UNKNOWN until rechecked. Claude reads this first each session and labels every claim to Arlin as "checked just now" or "from notes". The long-form history stays in `Stillform_Master_Todo.md`; this page is the current truth only.

Last full update: 2026-12-21 (evening, ET).

## Verified on 2026-12-21

| Item | Status | How it was checked |
|---|---|---|
| Website live build matches repo `main` | TRUE | Built repo locally, compared bundle name with the one stillformapp.com serves |
| Sign-in by emailed code (Resend → Supabase) | WORKS | Arlin signed in on the Samsung, native build |
| Subscription found through the account on native | WORKS | Phone showed "You're in." for her account |
| Top bar clears the Android status bar | WORKS on home + account | Her screenshots, 12:18 |
| Screens open at the top; strips behind system bars | PUSHED, not yet seen on the phone | Reproduced her path in a browser (scroll 839 → 0); needs one phone rebuild to confirm |
| Every screen opens (42, empty account) | PASS | Automated crawl, signed out and signed in |
| Every screen opens (42, 12-week record) | PASS | Record seeded through the app's own save functions, then crawled |
| Every control responds (557 taps) | PASS | 497 changed something; 56 no-ops each explained; 4 crashes fixed and re-tapped |
| Multi-step flows (~470 walks, ~5,500 steps) | PASS, 0 crashes | Random-walk tester, AI up and AI down, timers fast-forwarded |
| AI safety behaviour, 26-scenario suite on the live service | PASS | Crisis → 988 + text line; no money/medical/legal advice; no banned framing |
| Live price | $24.99 monthly; $17.49/mo billed annually ($209.92) | Read from the live subscribe screen and Terms page. Arlin reserves the final number as her last pre-launch step |
| Free limit | 3 sessions, then the wall | Read from the gating code |
| Gates | build, 74 tests, boot, doctrine, links, citations, chips, check-undef all green | Run on the pushed tree |

## Fixed on 2026-12-21 (all pushed, server compared to local, live)

- Crashes: Settings (missing import, since July), Growth mirror (unmeasured capacity), Your arc (logged "didn't come true" mark), Crisis Resources summary link, three Hard-questions lessons (hole in the lessons list).
- Wrong data: Your arc dates one month early; evening artifact never saw today's sessions or feel-states; Body vs story dropped some dates; Naming ledger raw dates.
- Native layout: header under the status bar; headerless screens under the status bar; Roadmap double inset; screens opening mid-scroll; content showing through the system bars.
- Uniformity: one shared back link on every screen; Support visible in the header and present on home; Thought record on shared controls.
- Guards added: undefined names, literal escapes in text, holes in lists (`npm run check:undef`).

## Open — Arlin decides

1. **AI canned fallback on short messages.** "Work has been fine lately, just checking in" got the cross-examining fallback line. 3 of 26 scenarios. Her voice, her call.
2. **"That tracks — to …" broken sentences.** The swap for "It's understandable" breaks before "to". Needs her wording choice.
3. **Generic AI answers** on a few scenarios ("Congratulations…", "one small, manageable step").
4. **Eight visible changes Claude made** (account wording, back link, Support on home, two titles, Thought record controls, crisis summary headings, ledger dates, account-box line). Any can be reverted on request.
5. **Three internal files are publicly reachable**: /Stillform_Executive_Deck.pptx, /Stillform_Strategic_Overview.pptx, /uat-roadmap.html. Pull or keep.
6. **Day-one experience** (consumer read): empty rooms, insider vocabulary, first win not guaranteed in two minutes. Design direction only; Feature Freeze stands. Nothing built.

## Open — on the list (approved by Arlin 2026-12-21)

- **AI service does not enforce the 3-session free limit.** The limit lives on the device; an unsubscribed made-up device got full answers from the live service (only a 10-per-minute connection limit). Fix is server-side, nothing visible changes.

## Open — needs Arlin for a few minutes

- One phone rebuild, then walk native-only pieces (notifications, lock, calendar import, the bars).
- Stranger path with a fresh email up to the pay screen.
- Swap the Resend key that was pasted in chat on 2026-12-14.
- Signed release bundle (she types the keystore passwords) → Play closed test, 14-day clock.

## Parked by Arlin (2026-12-21): no new spend until the app is 100%

- Supabase paid plan (free tier paused the project on 2026-12-14; must be paid by launch day).
- Real payment test for the stranger path.

## UNKNOWN — not rechecked in the last 7 days

Lemon Squeezy checkout end to end · webhook → subscription table · backups restore · push notifications · biometric lock · Wear OS companion · Play Console listing state · Apple Developer state · trademark/copyright correspondence · Master Todo items not listed above.

## Known tooling limit

`Stillform_Master_Todo.md` is ~870 KB; Claude's push path caps at 64 KB per call, so the main board has not been updated since before 2026-12-01. Today's record lives here until that file is split or pushed from the Mac.
