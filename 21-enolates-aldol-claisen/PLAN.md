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

Pending (designer).

## Status

- [x] Scope
- [x] Research
- [ ] Design
- [ ] Build
- [ ] CI green
- [ ] Merged
