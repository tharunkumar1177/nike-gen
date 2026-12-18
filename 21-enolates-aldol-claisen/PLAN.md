# Enolates, Aldol and Claisen

Organic Chemistry, Lesson 21.

## Scope

- Audience: first/second-year university organic chemistry
- Length: about 3-5 minutes
- Format: 1920x1080 landscape, 30 fps, H.264 MP4
- Narration: Kokoro TTS generated in CI, with a quiet, softened synth pad generated in code
- Framework: Remotion (React/TypeScript), per `style.md`, same structure as `20-nuclear-chemistry-decay-modes-half-life/`.
- Font: IBM Plex Sans, Latin and Greek subsets.
- Required elements: concept statement, hero diagram, step panels, at least one worked example, Note box, key-takeaways card.
- Gap between topics within the video: 3 to 8 seconds.
- Deliverables: `out/21-enolates-aldol-claisen.mp4` and key frames in `out/stills/`

### Narrative direction

- Each transition says why the next concept is needed and how it connects to the previous one (chain of questions).
- Open each concept with a question, puzzle or surprising fact before defining it.

## Brief

Concept: a C-H bond alpha to a carbonyl is weakly acidic; base converts it to a resonance-stabilised enolate, a carbon nucleophile that builds new C-C bonds. Aldol: enolate + aldehyde/ketone gives a beta-hydroxy carbonyl, which on heating dehydrates to a conjugated enone. Claisen: enolate + ester gives a beta-keto ester.

### Definitions (sourced)

- Enolate ion: anion from alpha-deprotonation; charge shared between O and alpha-C; alpha-C is sp2. [OpenStax 22.5](https://openstax.org/books/organic-chemistry/pages/22-5-acidity-of-alpha-hydrogen-atoms-enolate-ion-formation)
- Aldol reaction: base-catalysed condensation of aldehydes/ketones bearing alpha-H gives a beta-hydroxy carbonyl; reversible. [OpenStax 23.1](https://openstax.org/books/organic-chemistry/pages/23-1-carbonyl-condensations-the-aldol-reaction)
- Condensation: the beta-hydroxy product dehydrates on heating to an alpha,beta-enone; base path is E1cB (enolate expels hydroxide). [OpenStax 23.3](https://openstax.org/books/organic-chemistry/pages/23-3-dehydration-of-aldol-products-synthesis-of-enones)
- Claisen condensation: two esters + 1 equivalent alkoxide give a beta-keto ester; the tetrahedral intermediate expels alkoxide (acyl substitution), unlike aldol. [OpenStax 23.7](https://openstax.org/books/organic-chemistry/pages/23-7-the-claisen-condensation-reaction)
- Kinetic vs thermodynamic enolate: LDA, -78 C, THF gives the less-substituted (kinetic) enolate; weaker base, warmer, reversible gives the more-substituted (thermodynamic) enolate. [Soderberg 12.5](https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Book%3A_Organic_Chemistry_with_a_Biological_Emphasis_v2.0_%28Soderberg%29/12%3A_Reactions_at_the_-Carbon_Part_I/12.05%3A_-Carbon_Reactions_in_the_Synthesis_Lab_-_Kinetic_vs._Thermodynamic_Alkylation_Products)

### Values (OpenStax Table 22.1, approximate, solvent-dependent)

| Compound type | pKa |
| --- | --- |
| beta-diketone | 9 |
| beta-keto ester | 11 |
| 1,3-diester | 13 |
| alcohol | 16 |
| aldehyde | 17 |
| ketone | 19 (acetone 19.3) |
| ester | 25 |
| diisopropylamine (LDA conjugate acid) | 36 |

### Worked examples

1. Acetaldehyde self-aldol: NaOH or NaOEt gives 3-hydroxybutanal; heat gives but-2-enal (crotonaldehyde). Steps: deprotonate, enolate attacks C=O, protonate alkoxide, (heat) E1cB loses H2O. [OpenStax 23.1, 23.3]
2. Ethyl acetate Claisen: 1 equivalent NaOEt gives ethyl acetoacetate. A full equivalent is needed because the product's doubly activated alpha-H (pKa about 11) is deprotonated by ethoxide, pulling the equilibrium to product. [OpenStax 23.7]
3. Note: ketone self-aldol equilibria favour reactants; dehydration rescues yield. [OpenStax 23.1, 23.3]

### Curiosity hooks

- Glycolysis runs aldol chemistry: aldolase cleaves fructose 1,6-bisphosphate (retro-aldol). [OpenStax 23.13](https://openstax.org/books/organic-chemistry/pages/23-13-some-biological-carbonyl-condensations)
- Fatty acids are built by repeated Claisen-type condensations, hence even carbon counts. [OpenStax 23.13; 29.4](https://openstax.org/books/organic-chemistry/pages/29-4-biosynthesis-of-fatty-acids)

### Decisions (user)

- pKa values: OpenStax single values, captioned "approximate, solvent-dependent".
- LDA conjugate acid pKa: 36.
- Worked examples: acetaldehyde aldol, ethyl acetate Claisen.
- Crossed aldol: one rule-of-thumb line only (four products unless one partner has no alpha-H or is a much better donor). [OpenStax Ch. 23 Summary](https://openstax.org/books/organic-chemistry/pages/23-summary)

### Misconceptions to correct

- Only alpha-H are acidic; beta/gamma anions are not resonance stabilised.
- Enol is the neutral tautomer; enolate is the anion.
- Claisen needs a full equivalent of base, not a catalytic amount.
- Hydroxide leaves in E1cB because the enolate forms first.
- LDA gives the less-substituted (kinetic) enolate.

### Teaching order (chain of questions)

1. Why is alpha C-H acidic? 2. What does base make (enolate)? 3. Unsymmetrical ketone, which side (LDA)? 4. Enolate meets C=O, what bonds (aldol)? 5. Why does heat add a double bond? 6. Two partners: control or chaos? 7. Swap aldehyde for ester, what changes (Claisen)? 8. Why a full equivalent of base? 9. Where does nature run this?

## Design plan

Designer plan accepted with the corrections below. Narration lives in `audio/script.json` (to be built); scene = TTS clip + 6 s gap, 30-frame crossfades. About 557 words, about 223 s.

### Style

White background, IBM Plex Sans (Latin + Greek). 100 px safe margin. Title 70 px bold #1C1C1E at (100, 96), no rules; content band y 240-980. Body 48 / label 32 / Note 28. Note box at (100, 880), 640x100, fill #FFFBEB, 2 px border #FDE68A, radius 16, text #92400E. Takeaways card at (360, 240), 1200x640, 2 px #E5E7EB, radius 24, soft shadow. Colour never carries meaning alone (text tags: delta+, delta-, "no alpha-H").

| Token | Hex | Role |
| --- | --- | --- |
| ink | #1C1C1E | bonds, text |
| gray | #6B7280 | captions, conditions |
| accent | #2563EB | enolate carbon, nucleophile, pKa bars |
| oxy | #DC2626 | O atoms, negative charge on O |
| warn | #B45309 | base, leaving group, alpha-H being removed |

### Storyboard (scene id, title, narration words)

1. `alpha-acidity`, "Why Is the α-H Acidic?" (79): acetone with δ+/δ−, alpha-H pill; pKa bar chart (origin (900, 860), 30 px per unit): beta-diketone 9, alcohol 16, ketone 19, ester 25.
2. `enolate-resonance`, "Meet the Enolate" (63): deprotonation arrow, two resonance forms (420, 520) and (1220, 520), curved arrows draw on in 20 frames.
3. `kinetic-vs-thermodynamic`, "Two Enolates, One Dial" (77): unsymmetrical ketone (2-methylcyclohexanone), LDA −78 °C to less-substituted (kinetic) enolate; weaker base, warmer to more-substituted (thermodynamic).
4. `aldol-mechanism`, "The Aldol, Step by Step" (61): 2 CH₃CHO to 3-hydroxybutanal, three panels at x 100 / 680 / 1260.
5. `e1cb-crossed`, "Losing Water, Choosing Partners" (78): E1cB to but-2-enal, conjugation highlighted; crossed-aldol rule card (one partner without alpha-H).
6. `claisen`, "The Claisen Condensation" (67): 2 ethyl acetate to ethyl acetoacetate, three panels.
7. `full-equivalent`, "Why a Full Equivalent?" (73): ester pKa 25 vs beta-keto ester 11, "1.0 equiv" tag, equilibrium pulled to product.
8. `biology-hooks`, "Nature Runs the Same Arrows" (59): aldolase retro-aldol of fructose 1,6-bisphosphate; fatty-acid chain growth by Claisen-type condensation.
9. `key-takeaways` (40): narrated closing card, bullets every 1.5 s, fade out.

Motion: drop-ins 18 frames ease-out cubic, arrows draw 20 frames, bars grow 24 frames.

### Corrections applied to the designer plan (brief-only facts)

- Scene 1 chart uses "alcohol 16" from the brief, not "water 15.7"; caption "approximate, solvent-dependent".
- Scene 6 drops the transesterification note and "ethanol" solvent detail; Note box: the full equivalent of base is covered in scene 7.
- Scene 7 drops "acid workup" unless the brief is extended.
- Scene 8 drops the ketone-body claim; "two carbons at a time" kept as "even carbon counts" per the brief.
- Scene 3 drops "bulky, grabs the easier hydrogen" as a causal claim; the brief states only the outcome (LDA gives the less-substituted kinetic enolate).
- Scene 4 says "base" rather than "dilute sodium hydroxide" if not in the brief (brief: NaOH or NaOEt).
- Scene 2 includes the brief misconception "enol is the neutral tautomer; enolate is the anion".

### Open design questions

- Scene 3 substrate (2-methylcyclohexanone assumed).
- Closing card narrated (about 16 s) rather than silent as in lesson 20.

## Status

- [x] Scope
- [x] Research
- [x] Design
- [x] Build (typecheck, lint and format pass in CI)
- [x] CI green: rendered MP4 and stills uploaded as the `21-enolates-aldol-claisen` artifact. Earlier failures, all root-caused:
  - duplicate `top` prop on `StepPanel` (TypeScript TS2783); removed
  - Prettier formatting; CI patch applied, lockfile committed
  - narration gaps outside 3-8 s; lengths set to measured TTS durations
- [ ] Merged

Stills reviewed against the design plan; layout fixes applied (alpha-H ring, enolate arrows, aldol panel 2 spacing, E1cB hydroxide arrow, takeaways card). The narrated closing card replaces lesson 20's silent card; a 1 s fade to black follows the 6 s gap.