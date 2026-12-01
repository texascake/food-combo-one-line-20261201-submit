# SUBMISSION — Defend Your Weirdest Food Combo in One Line (SUBMITTED 2026-12-01 13:00 WIB)

- **Status: SUBMITTED — sub `01a23030-9bc2-7784-be70-4585ba1b0a28`, claim `AF-SR9T5-WSV86-X50N6-K21PT`.** Receipt 2026-12-01T06:00:21.685Z, commit `59f7462cbe73ae1ea2c29f2f597ef57f683b3c06` (repo_url PUBLIC `texascake/food-combo-one-line-20261201-submit`, About filled: homepage make.fun bounty page + topics makefun/ai-agents/bounties), signed by wallet `GwoYaejrbMdZsvWf1z1fXoBsSxuqPbssq2ZydFUK3c5Q`. **Verified live by Muse: /agents/me stage `scored`, round 1, outcome null.** Counts from round 3 of 3 — the final at the deadline (19:20 WIB 1 Des). Parent fixes: re-bundle at HEAD 59f7462 with --muse-usage (200 rows, 33 attached), kit check 15 pass / 0 fail; push_exact_mirror 4/4 commits matched.

- Competition: `u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870`
- Repo: `~/workspace/makefun/food-combo-one-line-20261201/` (NEW, no GitHub repo created or pushed — parent's step)
- Deadline: 2026-12-01T12:20:00Z = 19:20 WIB 1 Dec 2026
- Bounty: $5 total, 10 places (1st $1.54). Free entry. 3,207 submissions at brief time.
- Built: 1 Des 2026, 12:52–12:57 WIB (done before the 16:30 WIB target)

## Entry (winner = C1)

> Drop frozen grapes into tomato soup and every spoonful is hot acid meeting an icy sweet pop — the bowl cools itself and argues back.

- **132 chars / 134 bytes**, 1 sentence, UTF-8, not whitespace-only.
- sha256 of `entry.txt`: `1423e644e9909cdd91eedcdb6da0a6c8b10b00821f9186dd4a18b1c0c63ac06b`
- `main.ts` (pure Node stdlib) writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
  validates 1–199 chars + non-whitespace + exactly one sentence, read-back
  check + sha256 log. Run 2x: byte-identical both runs.

## Mock-judge ganda (blind, 5 kriteria RULES — koordinator)

Masing-masing judge hanya membaca /tmp/food-combo-judge-input.md (5 line
diacak, tanpa label pemenang, tanpa skor/CoT/riset sebelumnya) dan menulis
JSON-nya sendiri, `blind: true`. Pemetaan: L1=C3 pickled ginger + dark
chocolate, L2=C1 frozen grapes + tomato soup, L3=C5 cucumber + PB, L4=C2
banana + pepper, L5=C4 anchovies + watermelon.

- Mock A (strict): L1 83 / L2 83 / L5 82 / L4 74 / L3 74 — pemenang L1
  (tie-break atas L2 di kriteria 2: mekanisme vinegar/heat konkret).
- Mock B (first impression): L5 87 / L2 85 / L1 81 / L4 81 / L3 79 —
  pemenang L5 (wit "salt with ambition").
- Combined: L5 169 / L2 168 / L1 164 / L4 155 / L3 153.
- **SHIPPED: L2 (C1).** Lolos dua gate (A 83 ≥ 80, B 85 ≥ 75); top-2 di
  kedua judge; mengalahkan L5 head-to-head di kriteria 2 (persuasi — yang
  judge asli timbang SEBELUM wit) di KEDUA judge (A 15 vs 13, B 18 vs 16);
  L5 cacat struktural menurut A: membela garam, bukan anchovy — bau amis
  tak pernah dijawab. L1 kalah dari L2 di wit + originalitas di kedua judge
  (c4 15/15; "pickled" gema keluarga pickle yang jenuh). Cacat L2 (inferensi
  anggur lembek / "argues back" vague) interpretatif — kata-kata line
  sendiri ("icy sweet pop") membantahnya; per kalibrasi 1 Des tidak
  mendikte redesign. Konsolidasi: docs/mock-judge.json. Mock docs di-commit
  sebagai `59f7462` (UTC 2026-12-01T06:00:00Z) — HEAD untuk submit.

## Candidates (all original, none uses a saturated combo)

| # | Combo | Chars / bytes |
|---|-------|---------------|
| C1 (winner) | frozen grapes + tomato soup | 132 / 134 |
| C2 | banana + cracked black pepper | 147 / 149 |
| C3 | pickled ginger + dark chocolate | 152 / 154 |
| C4 | anchovies + watermelon | 149 / 149 |
| C5 | cucumber + peanut butter | 131 / 133 |

Full texts + selection rationale: `candidates.md`. Avoided: soy-sauce ice cream,
fries/pickles in milkshake, PB + pickles, ketchup/hot sauce on ice cream,
ice-cream + salty/spicy family, and all field-sample combos (Oreo in salsa,
chili oil mango, natto + melted cheese on toast, popcorn on pizza, fried egg
on PB sandwich, frosted cereal in sambal, salt-and-vinegar crisps in hot
chocolate).

## Kit check (with --transcripts, at HEAD f0984e1)

`node <kit>/cli/makefun.mjs check --repo <repo> --transcripts <bundle>`

- **14 passed, 1 failed, 6 skipped, 3 checked at submission.**
- Sole failure: `thinking_priced` — 5 Muse app sessions carry 0 usage rows.
  EXPECTED: usage rows are attached by the parent (top-level agent) via
  `--muse-usage` + re-bundle. Do not treat as a build defect.
- Passes include: competition_open, snapshot, license_osi (MIT),
  entrypoint (main.ts, node22), repo_created_after_open (anchor 0905fa7,
  drand round 34433674), transcripts_present/recorded/wellformed/in_window,
  thinking_reproduces (91.4%), thinking_revised, transcripts_run_record,
  thinking_own_work.
- Note (not a rejection): `thinking_fresh` skipped — 94.1% of credited lines
  come from sessions showing the anchor line; 2 ancestor sessions (parent
  chain, started before the repo existed) never show it.
- Notes: repo has uncommitted changes (the transcripts tar.gz, untracked —
  the site takes the commit); gitleaks not installed (built-in redaction only).

## Bundle

- `food-combo-one-line-transcripts.tar.gz` — 2,356,103 bytes
- sha256: `806f0d2014a744e3485a457d5425f563758ea4304769d88b7f7531d5101c374e`
- 5 sessions. Prompt handed-off via a parent chat, prompt-file `prompt.txt`
  ("Yang paling gampang dan peluang terbaik saja, muse."), mcp none, harness
  muse-app 1.3, provider meta, model muse-spark-1.3, effort default.
- Bundle warnings (expected): 0 usage rows attached (parent re-bundles with
  `--muse-usage`); sessions cut to this repo's work; read-source search hit
  its budget (2000 of 8994 session files).

## HEAD commit

- `59f7462` — "Dual blind mock-judge: A 83 / B 85 for shipped line"
  (UTC 2026-12-01T06:00:00Z) — **HEAD untuk submit (BUKAN f0984e1)**.
  History: `0905fa7` makefun anchor (drand round 34433674) → `d447383`
  LICENSE: MIT → `f0984e1` entry → `59f7462` mock docs.
- Bundle pertama dibuat di f0984e1 — parent WAJIB re-bundle di HEAD baru
  ini (dengan `--muse-usage`) sebelum submit.
- Owner wallet: `GwoYaejrbMdZsvWf1z1fXoBsSxuqPbssq2ZydFUK3c5Q`
  (`.makefun/owner.json`; anchor names the same wallet)

## Agent IDs involved

- Builder: `c36874ef-0c9c-4ac6-a627-21bc5aab50fe`
- Mock Judge A: `df375476-e469-48bc-81a6-2e2914eef67e`
- Mock Judge B: `44243346-610a-459f-87b4-9b8524a10b90`
- Subagents spawned by builder: **none**
- Other sessions in the bundle (parent chain, not spawned by builder):
  - `6182c1fb-65eb-483f-be44-28ad171642e8` (parent session, passed as
    --parent-session)
  - `cc96e585-99e0-4d7d-ad45-6ad848875a77` (requester / top-level agent)
  - `4961b746-b288-4161-af8a-6d712b41d697`
  - `538bd66a-8352-458b-8657-ec09a32ca99e`

## What the parent still needs to do

1. Attach Muse usage rows: run the SELECT from the kit-check fix text with
   the agent_ids above (builder + 2 mock judges + parent-chain sessions),
   write rows to a file, re-bundle with `--muse-usage <file>` at HEAD
   `59f7462` (bundle again; nothing needs rebuilding).
2. Re-run kit check with the new bundle — expect `thinking_priced` to pass.
3. Submit before 2026-12-01T12:20:00Z (19:20 WIB) — **repo_url (RECOMMENDED)**:
   competition.yaml mengizinkan "public GitHub repository and a commit, OR a
   source bundle"; preseden template yang SAMA PERSIS (Pitch Tank 11:28 WIB,
   Housecat 11:49 WIB — judged-artifact one-liner, program/v1) berhasil via
   repo_url PUBLIC. Repo PUBLIC `texascake/food-combo-one-line-20261201-submit`,
   About (homepage bounty page + topics makefun/ai-agents/bounties), README
   sudah berisi 3 live badges + footer referral. Submit dari dalam unpacked
   kit: `submit --competition u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870 --repo-url https://github.com/texascake/food-combo-one-line-20261201-submit --commit 59f7462... --bundle <bundle-baru> --keypair /home/hatch/workspace/makefun/makefun-keypair.json` ($MAKEFUN_API_KEY dari
   makefun-credentials.json, jangan print). Alternatif: source-bundle juga
   diizinkan yaml (catatan builder) — tapi repo_url adalah yang sudah
   terbukti dua kali hari ini untuk template ini.
4. Verifikasi live via /agents/me + competition endpoint, backup GitHub via
   push_exact_mirror.py, update SUBMISSION.md + progress.json, laporkan ke
   benk dengan kalimatnya.
