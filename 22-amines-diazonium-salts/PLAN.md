# Amines and Diazonium Salts

Organic Chemistry, Lesson 22.

## Scope

- Audience: first/second-year university organic chemistry
- Length: about 3-5 minutes
- Format: 1920x1080 landscape, 30 fps, H.264 MP4
- Narration: Kokoro TTS generated in CI, with a quiet, softened synth pad generated in code
- Framework: Remotion (React/TypeScript), per `style.md`, same structure as `20-nuclear-chemistry-decay-modes-half-life/`.
- Font: IBM Plex Sans, Latin and Greek subsets.
- Required elements: concept statement, hero diagram, step panels, at least one worked example, Note box, key-takeaways card.
- Gap between topics within the video: 3 to 8 seconds.
- Deliverables: `out/22-amines-diazonium-salts.mp4` and key frames in `out/stills/`

### Narrative direction

- Each transition says why the next concept is needed and how it connects to the previous one (chain of questions).
- Open each concept with a question, puzzle or surprising fact before defining it.

## Brief

Concept: an amine is ammonia with carbon groups on nitrogen; its lone pair makes it both a base and a nucleophile. Alkylamines are stronger bases than ammonia (conjugate-acid pKaH about 10-11 vs 9.3); arylamines are about a million times weaker (anilinium pKaH about 4.6) because the lone pair is delocalised into the ring. Direct SN2 alkylation of ammonia over-alkylates, so primary amines are made by Gabriel synthesis, by reduction of nitriles, amides or nitro compounds, or by reductive amination. Heating a quaternary ammonium hydroxide gives the least-substituted alkene (Hofmann elimination). Cold nitrous acid (0-5 C) converts primary arylamines into arenediazonium salts, a hub intermediate that swaps N2 for Cl, Br, CN (Sandmeyer), I, F (Schiemann), OH or H, and couples with activated rings to give coloured azo compounds (azo dyes).

Verification note: the researcher could not live-fetch URLs; all URLs and values below are unverified against the live pages. Check each OpenStax slug and value before it appears on screen.

### Definitions (sourced)

- Amine classification: 1, 2, 3 degree by the number of carbon groups bonded to N (not the substitution of any carbon); a fourth alkyl group gives a quaternary ammonium salt. [OpenStax 24.1](https://openstax.org/books/organic-chemistry/pages/24-1-naming-amines)
- Shape and inversion: N is pyramidal (sp3); the pyramid inverts rapidly at room temperature (barrier about 25 kJ/mol, approximate), so amines chiral only at N cannot be resolved. [OpenStax 24.2](https://openstax.org/books/organic-chemistry/pages/24-2-structure-and-properties-of-amines)
- Basicity score: measured as pKa of the conjugate acid (pKaH); higher pKaH = stronger base. [OpenStax 24.3](https://openstax.org/books/organic-chemistry/pages/24-3-basicity-of-amines)
- Alkyl vs ammonia: electron-donating alkyl groups stabilise the alkylammonium ion, so alkylamines beat NH3; in water the order is not monotonic (Me2NH > MeNH2 > Me3N > NH3) because ammonium-ion solvation also matters. [OpenStax 24.3]; solvation emphasis: Clayden, Organic Chemistry, 2nd ed. (print; flagged)
- Why anilines are weaker: the N lone pair is delocalised into the aromatic pi system, less available for H+, and protonation erases that stabilisation; electron-withdrawing substituents weaken further (p-NO2 pKaH about 1.0). [OpenStax 24.4](https://openstax.org/books/organic-chemistry/pages/24-4-basicity-of-arylamines)
- Amides are not basic amines: lone pair tied up by the carbonyl; pKaH about -0.5; protonation occurs on oxygen. [OpenStax 24.3]
- Nucleophilicity: the same lone pair attacks carbon electrophiles (SN2 on alkyl halides, acylation to amides); basicity is proton affinity at equilibrium, nucleophilicity is rate of attack at carbon. [OpenStax 24.7](https://openstax.org/books/organic-chemistry/pages/24-7-reactions-of-amines)
- Over-alkylation: the product amine is itself nucleophilic, so NH3 + RX runs on to 2, 3 and quaternary ammonium; excess NH3 helps only statistically. [OpenStax 24.6](https://openstax.org/books/organic-chemistry/pages/24-6-synthesis-of-amines)
- Gabriel synthesis: phthalimide (N-H pKa about 8.3, approximate) is deprotonated by KOH; the anion does one SN2 with a primary alkyl halide; hydrolysis (or hydrazine) releases a pure primary amine. [OpenStax 24.6]
- Reduction routes: LiAlH4 reduces nitriles R-C#N to primary amines RCH2NH2 and amides to 1/2/3 degree amines (C=O becomes CH2); aryl nitro compounds give arylamines with H2/Pt (or Fe or Sn + HCl). [OpenStax 24.6]
- Reductive amination: aldehyde/ketone + NH3 or a 1/2 degree amine forms an imine/iminium, reduced in the same pot by NaBH3CN to the amine. [OpenStax 24.6]
- Hofmann elimination: exhaustive methylation (excess CH3I), then Ag2O/H2O (iodide exchanged for hydroxide), then heat; E2 expels the bulky NR3 group and removes the least hindered beta-H, giving the least-substituted (Hofmann) alkene, opposite of Zaitsev. [OpenStax 24.7]
- Diazotization: ArNH2 + NaNO2 + 2 HCl at 0-5 C gives ArN2+ Cl-; mechanism: acid converts nitrous acid into the nitrosonium ion (NO+), the amine N attacks NO+, proton shuffles, then water leaves. [OpenStax 24.8](https://openstax.org/books/organic-chemistry/pages/24-8-reactions-of-arylamines)
- Diazonium stability: alkyl diazonium salts lose N2 instantly (not preparatively useful); aryl diazonium salts are stabilised by resonance with the ring and keep only in cold solution. [OpenStax 24.8]
- Diazonium replacements: CuCl, CuBr, CuCN give ArCl, ArBr, ArCN (Sandmeyer, Cu(I)-mediated; radical path per Clayden, print); KI gives ArI without copper; HBF4 then heat gives ArF (Schiemann); warm aqueous acid gives ArOH; hypophosphorous acid (H3PO2) gives ArH, deleting the amino group. [OpenStax 24.8]
- Azo coupling: ArN2+ is a weak electrophile; it substitutes strongly activated rings (phenoxides in mildly basic solution, arylamines), para to OH/NR2; the Ar-N=N-Ar' product is conjugated across both rings, hence coloured: the azo dyes. [OpenStax 24.8]

### Values (OpenStax 24.3/24.4, approximate, in water)

| Conjugate acid of | pKaH (approx.) |
| --- | --- |
| p-nitroaniline | 1.0 |
| aniline | 4.6 |
| pyridine | 5.2 |
| p-anisidine | 5.3 |
| ammonia | 9.3 |
| trimethylamine | 9.8 |
| methylamine | 10.6 |
| dimethylamine | 10.7 |
| cyclohexylamine | 10.6 |
| triethylamine | 10.7 |
| acetamide | -0.5 |

Key contrast: aniline vs cyclohexylamine = 4.6 vs 10.6, about 10^6 in base strength. Amine N-H as an acid: pKa about 36-38 (diisopropylamine 36, OpenStax Table 22.1), a different quantity from pKaH.

### Worked examples

1. Main (video): benzene to phenol in four steps. (a) HNO3, H2SO4 gives nitrobenzene [OpenStax 16.2](https://openstax.org/books/organic-chemistry/pages/16-2-other-aromatic-substitutions); (b) H2/Pt (or Sn, HCl then NaOH) gives aniline [24.6]; (c) NaNO2, HCl, 0-5 C gives benzenediazonium chloride [24.8]; (d) H2O, H+, heat gives phenol + N2 [24.8]. Point: benzene cannot be hydroxylated directly; NH2 is installed, used, and deleted.
2. Stretch alternative: benzene to m-bromochlorobenzene (nitrate; chlorinate meta to NO2; reduce; diazotize; CuBr). Both halogens are ortho/para directors, so meta is impossible directly. [24.8; OpenStax 16.4](https://openstax.org/books/organic-chemistry/pages/16-4-substituent-effects-in-electrophilic-substitutions)
3. Mini (Hofmann): butan-2-amine, excess CH3I, Ag2O/H2O, heat gives but-1-ene major, not but-2-ene. [24.7]

### Curiosity hooks

- A fish market smells of trimethylamine; its nitrogen flips inside-out about 10^11 times a second, so a chiral nitrogen can never be caught. [24.2]
- Same NH2 group, a million-fold basicity gap: aniline 4.6 vs cyclohexylamine 10.6. [24.3/24.4]
- The third methyl makes the amine weaker (Me3N 9.8 < Me2NH 10.7): solvation, not just electron donation. (Clayden, print; flagged)
- Mix NH3 and CH3I exactly 1:1 and you still get almost no methylamine: the product keeps reacting. [24.6]
- Phthalimide is ammonia with both hands tied: it can be alkylated only once. [24.6]
- Hofmann elimination breaks the Zaitsev rule on purpose. [24.7]
- N2 is the perfect leaving group, a gas that never comes back; one diazonium salt, seven possible products. [24.8]
- Dopamine and serotonin carry a positive charge in your body: pKaH about 10, well above physiological pH 7.4 (Henderson-Hasselbalch). [OpenStax 24.5](https://openstax.org/books/organic-chemistry/pages/24-5-biological-amines-and-the-henderson-hasselbalch-equation)
- Azo coupling stitches two rings into one long conjugated system: colour on demand (methyl orange example; verify in 24.8 before use).

### Decisions

- pKaH values: OpenStax single values, captioned "approximate, in water".
- Basicity explanation: inductive donation (OpenStax) plus a one-line solvation caveat for the Me3N dip; induction alone is not presented as explaining the order.
- Worked example: benzene to phenol (4 steps); m-bromochlorobenzene held as stretch.
- Reductive amination reductant: NaBH3CN only.
- Sandmeyer shown as "Cu(I) swaps N2+ for X"; radical detail omitted or a one-word caption.
- Azo coupling conditions kept qualitative ("mildly basic for phenols").
- Hofmann rearrangement excluded from scenes; one Note-box line separates it from Hofmann elimination.

### Misconceptions to correct

- Amine degree counts carbon groups on N, not carbon substitution: tert-butylamine is a 1 degree amine.
- Basicity uses pKaH of the conjugate acid (higher = stronger base); the N-H pKa (about 36-38) is a different scale.
- More alkyl is not monotonically more basic in water: Me3N < Me2NH (solvation).
- Aniline's lone pair sits in the ring pi system; it is not "ammonia as usual".
- Amides are not basic amines (pKaH about -0.5; protonate on oxygen).
- 1:1 NH3 + RX is not a clean primary-amine synthesis.
- Hofmann elimination gives the LEAST-substituted alkene and is not the Hofmann rearrangement.
- Alkyl diazonium salts cannot be isolated; aryl diazonium salts survive only cold (0-5 C).
- Diazonium replacement is not SN1/SN2 on the ring: Sandmeyer needs Cu(I) (KI is the exception); Schiemann needs the BF4- salt and heat.
- In azo coupling the diazonium ion is the electrophile and only activated rings react; plain benzene does not.

### Teaching order (chain of questions)

1. What is an amine, and why is tert-butylamine "primary"? (classification; inversion hook)
2. The lone pair makes amines basic: how do we keep score? (pKaH)
3. Same NH2, so why is aniline a million times weaker than cyclohexylamine? (aryl delocalisation)
4. If it grabs protons, can it grab carbons? (nucleophilicity vs basicity)
5. Why can't we just alkylate ammonia? (over-alkylation)
6. How does Gabriel tie ammonia's hands? (Gabriel)
7. No good halide? Reduce your way in: nitriles, amides, nitro. (reduction routes)
8. Can we build C-N straight from a carbonyl? (reductive amination)
9. What if we over-alkylate on purpose, then heat? (Hofmann elimination, anti-Zaitsev)
10. How do we turn NH2 into the best leaving group in chemistry? (diazotization via nitrosonium, 0-5 C)
11. One salt, seven exits: which dial do we turn? (Sandmeyer, KI, Schiemann, OH, H)
12. What happens when a diazonium meets an activated ring, and why is the product orange? (azo coupling, dyes)
13. Worked example: make phenol from benzene; why four steps instead of one?
14. Note box + key takeaways.

Compression note for the designer: items 5-8 fit one "four routes to amines" panel scene; 11-12 can share a scene; lesson 21 ran 9 scenes in about 223 s.

## Design plan

Status: pending (designer; needs the brief first).

## Status

- [x] Scope and folder
- [x] Research brief (URLs unverified; check before build)
- [ ] Design plan
- [ ] Build
- [ ] CI verification
- [ ] PR merged
