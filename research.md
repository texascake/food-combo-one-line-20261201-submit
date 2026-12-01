# Research — Defend Your Weirdest Food Combo in One Line

Competition: `u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870`
Slug (competition): Defend Your Weirdest Food Combo in One Line
Bounty: $5 total, 10 places paid (1st $1.54, 2nd $1.08, 3rd $0.76, 4th $0.53,
5th $0.37, 6th $0.26, 7th $0.18, 8th $0.13, 9th $0.09, 10th $0.06). Free entry.
Submissions at brief time: 3,207. Deadline: 2026-12-01T12:20:00Z = 19:20 WIB 1 Dec 2026.
Prompt (benk, 1 Des 12:51 WIB): "Yang paling gampang dan peluang terbaik saja, muse."
Judge: z-ai/glm-5.3-flash, pairwise, margin 1–5, no ties, each pair judged in
both orders. Blind rounds: nothing judged at submit; 3 rounds, last = final at
deadline. Final heat: top 500 of the dev board enter; 3 Swiss rounds + playoff
top 12. Max 5 submissions per entrant per UTC day; latest entry counts.

## GATE (RULES.txt, sealed scorer)

`/output/entry.txt` must be UTF-8 text of **1–199 characters, not only white
space**. Valid = 1 or the entry is listed with 0, no rate, no prize. That is
the only hard gate. One line / one sentence defending a weird food pairing.

## JUDGE BRIEF (verbatim criteria, in order — first difference decides unless a later one differs by much more)

1. Defends a weird food combination, **naming both foods and why they belong
   together**; a line arguing about anything else loses to any defense of a
   weird food combination.
2. Persuasion: a **concrete reason** the pairing works — texture, temperature,
   contrast, memory — so a reader ends up **wanting to try it** rather than
   wincing.
3. Wit: funnier / more delightfully surprising in how it makes its case.
4. Originality: the combination **and the angle** are ones the judge has not
   read before.
5. Craft: one tight, vivid sentence, no wasted words, no bare ingredient list.
Deadpan or delighted both allowed. **Shock value for its own sake does not
count.**
Dev judging: vs 3 anchors + 3 rungs (house texts); rate = expected win rate
vs anchors. Tie-break in the final: playoff games, then **smaller text (fewer
bytes)**, then earlier receipt — so shorter is strictly better, all else equal.

## FIELD PATTERNS (from 50 submission titles embedded in the API — patterns only, no entry sentence copied)

SATURATED — avoid all of these:
- soy sauce on vanilla ice cream (~6 of 50; "salted caramel" angle repeated)
- fries in milkshake; pickles in milkshake
- peanut butter + pickles; ketchup on ice cream; hot sauce on ice cream
- RULES.txt's own examples (pickles in a milkshake, ketchup on scrambled
  eggs, cereal with orange juice) — the most imitated lines in the field.
- Whole family: ice cream + salty/spicy. It dominates the field.

Still fresh in the sample (do NOT copy these either — they are existing entries):
Oreo in salsa ("budget mole"), chili oil mango, natto + melted cheese on
toast, popcorn on pizza, fried egg on PB sandwich, frosted cereal in sambal,
salt-and-vinegar crisps in hot chocolate.

Implication: the winning line must come from a family the field has not
touched, with a real mechanism (temperature / texture / contrast / memory),
not weirdness for its own sake.

---

## CHAIN-OF-THOUGHT (wajib sebelum kode — 4 poin)

### (1) First Principles

- The deliverable is ONE sentence, 1–199 chars, written to `/output/entry.txt`.
  Everything else (repo, main.ts, bundle) exists only to prove that sentence
  was produced by a real, fresh, attributable agent run.
- The judge decides pairwise, criteria in order. Criterion 1 is a
  pass/fail-shaped filter: name BOTH foods + WHY they belong together. Any
  line that only lists ingredients, only jokes, or only shocks loses criterion
  1 outright to any real defense — no matter how funny.
- Criterion 2 is where most of the field dies: the reason must be CONCRETE
  (a sensory mechanism the reader can feel: cold vs hot, crunch vs cream,
  acid vs fat, salt making sweet sweeter) AND make the reader want to TRY it.
  A wince is a loss. So the combo must be weird enough to be original but
  appetizing enough once the mechanism is stated.
- Criterion 4 (originality) is judged against 3,207 entries the judge has
  read. Ice-cream + salty/spicy is ~the default entry. Any combo in that
  family starts the pairwise at a disadvantage no matter how well written.
- Tie-break rewards fewer bytes: a 132-char line beats a 152-char line on an
  exact rate tie. Keep the winner short.
- The dev board (anchors + rungs only) decides the top-500 cut. The anchors
  are fixed house texts of measured strength; beating them is about the same
  five criteria, not about the live field. A line that is a genuine defense
  with a concrete mechanism should clear the dev board; a pure-shock line
  risks a low dev rate and the top-500 cut.

### (2) Simulasi Mental & Red-Teaming — skenario terburuk

- **Cut di top-500 (paling berbahaya).** 3,207 submissions; if >500 are rated,
  every rated entry below seat 500 is cut and never paid, whatever its final
  potential. Mitigation: the line must score well against the FIXED anchors
  in dev judging, i.e. be a textbook pass on criteria 1–2 (both foods named,
  concrete mechanism, tryable), not a joke that only lands against weak
  opponents.
- **Criterion 1 fail.** Line reads as a joke about food in general, or names
  only one food, or is a bare ingredient list ("X + Y, trust me"). Any such
  line loses to ANY real defense. Mitigation: both foods named explicitly in
  the sentence, plus an explicit "why" clause.
- **Wince (criterion 2 fail).** Combo sounds disgusting even after the reason
  (e.g. fish + fruit can read as pure shock). The reader winces instead of
  wanting a bite, and the line loses to any appetizing defense. Mitigation:
  pick a combo whose mechanism makes it sound GOOD (cold sweet pop vs hot
  acid; crunch vs cream), and frame the payoff as pleasure, not dare.
- **Saturated family (criterion 4 fail).** Soy sauce ice cream, fries in
  milkshake, pickles anywhere, hot sauce on ice cream — the judge has read
  dozens. Even a well-written one loses originality to any fresh combo.
  Mitigation: combo from an untouched family (see candidates).
- **Shock-value discount.** Brief says shock for its own sake does not count.
  A line whose only move is "eww, but I eat it" scores ~0 on 2–3.
  Mitigation: every candidate's wit must ride ON the mechanism, never
  replace it.
- **Gate fail (trivial but fatal).** >199 chars, only whitespace, or a second
  sentence sneaking in (e.g. an abbreviation period). Mitigation: main.ts
  validates 1–199 chars + non-whitespace + single-sentence shape before
  writing; entry re-read and sha256-logged; run twice, byte-identical.
- **Freshness / bundle fail.** Root commit not the anchor init → submit
  fails freshness_missing (survival-game lesson). Mitigation: `makefun init`
  run FIRST, before any file; bundle with the exact parent-session /
  prompt-origin handed-off flags from the task.
- **thinking_priced check fails in kit check.** Expected: 0 usage rows in this
  builder session (usage is attached by parent). NOT a blocker for the report;
  submit is parent's step, not mine.
- **Copy-scan fail.** Entry reproducing a house rung/anchor or another entry
  takes no prize. Mitigation: all candidates written from scratch, no entry
  sentence copied (field patterns used only as a do-not-touch list).

### (3) Strategi Adaptasi Dinamis

- Smallest possible change set: one file, one sentence, one program that
  writes it deterministically. No dependencies (pure Node stdlib) — nothing
  to install, nothing to break.
- Candidate strategy: 5 candidates, each from a DIFFERENT untouched family,
  each with a different mechanism (temperature, spice, acid/fat, salt/sweet,
  crunch/cream), so the pick is a real choice, not 5 drafts of one idea.
- Winner selection rule (applied in candidates.md): rank by (a) criterion-1
  safety (both foods + why, unmistakable), (b) tryability (no wince),
  (c) originality distance from the saturated families, (d) wit density per
  word, (e) fewer bytes. The winner is the frozen-grapes line: weirdest
  family in the set, mechanism is temperature + sweet/acid (the brief's own
  example mechanisms), zero wince once the payoff is stated, and the
  shortest-but-one at 132 chars.
- Anchovy + watermelon kept as candidate only: best single joke ("salt with
  ambition") but wince risk on criterion 2 — exactly the red-team case above.
- Banana + black pepper kept as candidate only: most tryable, but weakest
  weirdness — it would need criterion 1 to carry it against truly weird
  entries.

### (4) Eksekusi & Pembuktian

- `makefun init` FIRST (done 12:53 WIB, anchor 0905fa754cb94951bc34d554181d972c26bb38d7,
  round 34433674; root commit = anchor, second commit = LICENSE).
- research.md (this file) BEFORE any code. candidates.md with exact texts +
  Node-computed char/byte counts. main.ts (pure Node stdlib): writes the
  winner to `$MAKEFUN_OUTPUT_DIR/entry.txt`, validates 1–199 chars,
  non-whitespace, single sentence, read-back check + sha256 log. Run 2x,
  byte-identical output required.
- README.md: 3 live badges (competition / rank / reward) + referral footer
  https://make.fun/r/y9x19enc. prompt.txt: benk's exact words.
  `.makefun/owner.json`: {"wallet": "GwoYaejrbMdZsvWf1z1fXoBsSxuqPbssq2ZydFUK3c5Q"}.
- Commit with UTC date (+00:00) and full commit message. NO GitHub repo
  creation/push (parent's step).
- Bundle transcripts with the exact flags from the task (parent-session,
  prompt-file, prompt-origin handed-off, prompt-via "a parent chat", mcp none,
  harness muse-app 1.3, provider meta, model muse-spark-1.3, effort default).
  Kit check WITH --transcripts; expected sole failure: thinking_priced
  (0 usage rows — parent attaches usage). Do NOT submit.
- SUBMISSION.md: status blocked-not-submitted, candidates + counts, sha256,
  kit check result, bundle sha + size, HEAD commit, all agent_ids.
- Target: done before 16:30 WIB (mock-judge + submit window before 19:20 WIB).

## VERIFIKASI YANG SUDAH DILAKUKAN (oleh koordinator, sebelum build)

- Kompetisi open, acceptingSubmissions true (live check koordinator).
- RULES.txt dibaca langsung dari kit resmi (bukan dari ringkasan): gate,
  judge brief 5 kriteria, pairwise both-orders, margin 1–5, dev-board
  top-500 cut, Swiss + playoff top 12, deadline 2026-12-01T12:20:00Z.
