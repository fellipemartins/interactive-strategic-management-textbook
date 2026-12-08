# Interactive Strategic Management Textbook: Course Blueprint

*Draft v0.2. This is a working document and everything in it can change. Open questions are marked **[DECIDE]**, and proposals still waiting for your approval are marked **[PROPOSAL]**.*

---

## 1. The idea in one paragraph

This is an undergraduate Strategic Management course, taught in English to Brazilian students and fully usable in Portuguese. It comes in two formats that share one structure. **12 classes = 12 units.** Each unit is both a **book chapter** (built with Jupyter Book: the reference text students read and come back to) and an **interactive slidebook** (the class itself, in the spirit of PPGA Interativo: plain language, solid understanding, lots of interaction). Each unit has a **core** layer that everyone must master, plus **self-study** layers for those who want more. Each class runs **5–6 hours** and uses **at least one named teaching approach**. Those approaches run **offline**, except in **two classes that use AI** (an institutional requirement).

---

## 2. Decisions so far

| Topic | Decision |
|---|---|
| Language | **100% bilingual (EN/PT) with a toggle**, in both the book and the slidebook. The material is also meant for Portuguese-taught classes. **Written in English first**, then translated. |
| Toggle behaviour | Each page has its own toggle. The choice is **not carried** to other pages, units or formats: students switch by hand wherever they are. |
| Order of work | (1) Plan the overall content and check that every core concept is covered → (2) prototype one unit → (3) freeze the template → (4) build the remaining units. |
| Activities | The slidebook has its own interactive activities (self-check questions, sliders, sorting and the like). The unit's **teaching approach** (jigsaw, war game, role-play…) is run **offline**, except in **2 classes that use AI**. |
| Class use | Slidebook **projected** by the instructor; students may **follow on their own devices**. |
| Company thread | **None.** No semester-long company project. |
| How we write | **Theory comes first.** Units are built from theory outward, and mini cases are added where a concept needs one. In class, the order can vary: some units can open with the case or problem. |
| PPGA Interativo | Links are possible where they fit. **[DECIDE later]** |
| Live voting | **None for now.** Could be added later. |
| Exercises | **ENADE-style question sets every X slides**, using all formats (see §7). X will be set during prototyping. |
| Repo | Public, personal account: `fellipemartins/interactive-strategic-management-textbook`. |

---

## 3. Design principles

1. **Depth means reasoning, not more topics.** Every unit is built around one **central strategic puzzle**. Students learn the mechanism (why it works), its boundary conditions (when it stops working), the evidence, and the rival view.
2. **Frameworks are tools to critique, not checklists.** Every tool (Five Forces, SWOT, VRIO, BCG, BSC…) comes with its *limits*: where it breaks, what it hides, and who criticised it.
3. **Plain language first, then the precise term.** Explain the idea in everyday words, then give the technical name.
4. **Interaction every few minutes.** In the slidebook, students should never go more than ~3 content screens without doing something.
5. **Mini cases where the theory needs them.** Brazilian cases by default (Natura, Magalu, Embraer, WEG, Ambev, Nubank, iFood, Localiza, Azul/GOL/LATAM, Vale, Petrobras…). Global classics where they are the best teaching case (Southwest, IKEA, Apple, Netflix, Kodak…).
6. **Critical independence.** The teaching approaches run offline so students reason for themselves. The two AI classes are designed so that students *judge* the AI's work rather than hand their thinking over to it.

---

## 4. Content layers in each unit

| Layer | Label (EN / PT) | What it holds | Who |
|---|---|---|---|
| **Core** | Core / Essencial | Concepts, mechanisms, tools and their limits, mini cases, ENADE question sets. Covered in class. | Everyone |
| **Go deeper** | Go deeper / Aprofunde | The classic papers behind the ideas, the formal logic, the scholarly debates. | Self-study |
| **Brazil lens** | Brazil lens / Olhar Brasil | How the idea plays out in Brazil: institutions, regulation, family business groups, state-owned firms, volatility. | Self-study |
| **Practice** | Practice / Pratique | Extra mini cases, more ENADE questions with worked answers, exercises. | Self-study |

The same labels and colours are used in the book and the slidebook, so students always know what is required.

---

## 5. Core-concept coverage map **[PROPOSAL]**

The goal is to make sure nothing central is missing. The map includes the classic models that Brazilian curricula and ENADE expect (SWOT, BSC, BCG, Ansoff, mission/vision, scenario planning), but every one of them is taught alongside its critique.

| # | Unit | Central puzzle | Core concepts | Go deeper (examples) |
|---|---|---|---|---|
| 1 | **What strategy is (and isn't)** | Why are most "strategic plans" not strategies at all? | Definitions of strategy; Mintzberg's 5 Ps; deliberate vs. emergent strategy; strategy vs. operational effectiveness; good vs. bad strategy (Rumelt's kernel); mission, vision, values; levels of strategy (corporate, business, functional); the strategic management process (analysis → formulation → implementation) | Planning school vs. learning school; strategy-as-practice; Porter 1996 |
| 2 | **Value creation & competitive advantage** | What does it actually mean to "have" a competitive advantage? | Willingness to pay, price, cost and supplier opportunity cost (the value stick); value created vs. value captured; competitive advantage and how to measure it (accounting, market, economic profit); temporary vs. sustained advantage; stakeholders as claimants on value | Brandenburger & Stuart; persistence of profits; industry vs. firm effects (Rumelt 1991; McGahan & Porter 1997) |
| 3 | **The external environment** | Why are some industries so much more profitable than others? | PESTEL; scenario planning; Five Forces (done properly, with evidence); complementors and the value net; industry life cycle; strategic groups and mobility barriers; key success factors | Critiques of Five Forces (static, ignores cooperation); hypercompetition |
| 4 | **Competitive dynamics** | When should you fight a rival, and when should you hold back? | Action and response; first-mover advantages and disadvantages; entry deterrence; commitment; basic game theory (payoff matrices, Nash equilibrium, sequential games, prisoner's dilemma in pricing) | Signalling; multimarket contact; red queen competition |
| 5 | **Internal analysis: resources & capabilities** | Why can't competitors simply copy the leader? | Resources vs. capabilities; the RBV (heterogeneity, immobility); VRIO; value chain analysis; isolating mechanisms (causal ambiguity, path dependence, social complexity); core competences; SWOT/TOWS as a synthesis of external and internal analysis, and its limits | Barney 1991; Prahalad & Hamel; dynamic capabilities (Teece); the critique that the RBV is tautological |
| 6 | **Business-level strategy: positioning & fit** | Why does trying to be everything to everyone fail? | Generic strategies (cost leadership, differentiation, focus); trade-offs; "stuck in the middle"; activity systems and fit; Blue Ocean, with its critique | Siggelkow on fit; integrated cost–differentiation strategies; evidence on hybrid strategies |
| 7 | **Innovation & disruption** | Why do great incumbents lose to inferior newcomers? | Types of innovation (incremental, radical, architectural); technology S-curves; disruptive innovation; business model innovation and the Business Model Canvas; ambidexterity; the innovator's dilemma | Henderson & Clark; Christensen vs. Lepore; open innovation |
| 8 | **Platforms, ecosystems & digital strategy** | Why do some markets become winner-take-all? | Network effects (direct and indirect); multi-sided platforms; the chicken-and-egg problem; ecosystems and complementors; data as a strategic resource | Platform envelopment; regulation (Pix vs. card networks); AI and strategy |
| 9 | **Corporate strategy: scope** | When does owning more businesses create value, and when does it destroy it? | Growth directions (Ansoff matrix); related vs. unrelated diversification; synergies; vertical integration and make-or-buy (transaction cost economics); portfolio matrices (BCG, GE–McKinsey) and their limits; corporate parenting | Williamson; the conglomerate discount; Brazilian business groups and institutional voids |
| 10 | **Growth modes: M&A and alliances** | Why do most acquisitions fail to create value for the buyer? | Build–borrow–buy; motives for M&A; acquisition premium and synergy valuation; post-merger integration; strategic alliances and joint ventures; alliance governance | Winner's curse; hubris hypothesis; real options |
| 11 | **Global strategy** | Is the world really flat for firms? | Why firms go abroad; CAGE distance; integration–responsiveness (global, multidomestic, transnational); entry modes; liability of foreignness; emerging-market multinationals | Ghemawat; Uppsala model; Brazilian multilatinas (Embraer, JBS, Natura &Co, WEG) |
| 12 | **Stakeholders, governance & execution** | Can a firm do well by doing good, and why do good strategies fail in execution? | Stakeholder theory vs. shareholder primacy; CSR, shared value, ESG; corporate governance and agency problems; strategy implementation: structure, the Balanced Scorecard and strategy maps, OKRs, leading change | Friedman vs. Freeman; evidence on ESG and performance; why strategies fail to be executed |

**Points for you to check:**
- **Unit 12 is overloaded.** One option is to move governance and agency problems to Unit 9 (corporate strategy). Another is to split stakeholders/ESG and execution, which would need a 13th unit or a merger elsewhere (Units 7 + 8, for example). **[DECIDE]**
- **Strategy and AI** gets only a light touch (Unit 8, Go deeper). Do you want more? **[DECIDE]**
- Have I **missed anything your institution requires** (e.g., specific ENADE themes, sustainability requirements)? **[DECIDE]**

---

## 6. Teaching approach per unit **[PROPOSAL]**

The approaches run offline, except in the two AI classes. Peer Instruction without live voting works with **A–E answer cards** that students hold up (cheap, quick, no devices needed).

| # | Main approach | How it runs offline |
|---|---|---|
| 1 | **Peer Instruction** | Misconception questions about what "strategy" means. Vote with A–E cards → discuss with a neighbour → re-vote. |
| 2 | **Inquiry-Based Learning** | Teams get printed performance data for a set of firms and build and defend their own explanation of why profits differ, before seeing the theory. |
| 3 | **AI #1: AI as analyst, students as auditors** | The AI produces a Five Forces / PESTEL analysis of a Brazilian industry. Students audit it: wrong facts, missing forces, weak reasoning, unsupported claims. |
| 4 | **Simulation / war game** | A paper-based pricing and entry-deterrence game played in rounds, with payoffs tracked on the board. |
| 5 | **Case-Based Learning** | VRIO and value chain on a printed mini case. Teams defend which resources are a source of *sustained* advantage. |
| 6 | **Team-Based Learning** | Individual readiness test (iRAT) → team test (tRAT) with scratch cards → application exercise: map an activity system on poster paper. |
| 7 | **Design Thinking** | Redesign an incumbent's business model under disruptive threat, using paper canvases and prototypes. |
| 8 | **Game-based learning** | A card or board game about launching a platform (the chicken-and-egg problem). |
| 9 | **Problem-Based Learning** | "Should company X enter business Y?" Teams work on the problem before the formal theory is presented. |
| 10 | **Role-play** | An acquisition negotiation between buyer and target teams, with confidential information for each side. |
| 11 | **AI #2: AI as Socratic sparring partner** | Students build a CAGE analysis and an entry-mode choice with an AI that questions them instead of answering. They hand in their reasoning and a critique of the dialogue. |
| 12 | **Jigsaw** + **ungrading element** | Expert groups (stakeholders, governance, BSC, change) teach their home teams, then work on an integrative case. Students self-assess their learning across the course. |

**Cross-cutting:** a **flipped** element (core reading of the book chapter before class) and **Just-in-Time Teaching** (short warm-up questions before class). Whether these are required depends on what students will realistically do. **[DECIDE]**

**Why AI in Units 3 and 11:** in Unit 3, AI shows up early as something to *distrust and check*. In Unit 11, it comes late as a *thinking partner*, once students have enough theory to push back. In both, the deliverable is the student's judgement, not the AI's output.

---

## 7. ENADE-style question sets

They are placed every X slides (X to be set during prototyping) and also in the book's Practice sections. They use all ENADE formats:

| Format | Description |
|---|---|
| Multiple choice (A–E) | A context text or mini case, a stem, five options. |
| Statements I, II, III (IV) | "Which statements are correct?", with combinations as options. |
| Assertion–reason | "Assertion I … BECAUSE assertion II …", with the standard five ENADE options. |
| Short essay (*discursiva*) | Open answer with a marking guide (*padrão de resposta*). |

- Every item has a **worked answer key**: why the right answer is right and why each wrong option is wrong. This is where a lot of the depth lives.
- Fully bilingual, like the rest of the material.
- **[DECIDE]** In the slidebook: do students answer with instant feedback, or is the answer revealed only when you choose (projected mode)? Or both, with a "reveal" button?

---

## 8. Shape of a 5–6 hour class **[PROPOSAL]**

| Block | ~Time | Content |
|---|---|---|
| 1 | 75 min | Hook (the central puzzle) → concept block 1 → ENADE set |
| — | break | |
| 2 | 75 min | Concept blocks 2–3 → ENADE set |
| — | long break | |
| 3 | 90 min | **The unit's teaching approach** (offline / AI) |
| — | break | |
| 4 | 60 min | Debrief of the activity → concept block 4 (limits, debates) → synthesis → exit ENADE set |

**[DECIDE]** Real class times and breaks, and whether the teaching approach should sit in the middle (as above) or at the end.

---

## 9. Anatomy of a unit

**Book chapter (Jupyter Book):** learning objectives → the puzzle → core sections (each with a plain-language summary) → mini cases → limits of the tools → Go deeper → Brazil lens → Practice (ENADE items with worked answers) → key terms (EN/PT) → references.

**Slidebook:** the same structure, broken into screens with interaction, plus the activity materials for the teaching approach (printable handouts, role cards, game boards, AI prompts for the two AI classes).

**Interaction library** (built once, reused in every unit): predict-then-reveal · ENADE question widget (all 4 formats, EN/PT) · sliders and calculators (e.g., the value stick) · drag-and-sort (e.g., VRIO) · 2×2 / scatter plotter (strategic groups, BCG) · payoff-matrix explorer · branching scenario ("you are the CEO…") · timeline · glossary flip cards · printable handout export.

---

## 10. Technical architecture

```
interactive-strategic-management-textbook/
├── book/                 ← Jupyter Book 2 (MyST): en/ and pt/ trees, toggle in the header
├── slides/               ← slidebook (static HTML/CSS/JS)
│   ├── assets/           ← design system + interaction library + i18n
│   └── unit-01/ … unit-12/
├── shared/
│   ├── glossary.yml      ← one bilingual glossary
│   ├── questions/        ← ENADE item bank (YAML, EN+PT), feeding both book and slides
│   └── images/
├── course/               ← syllabus, schedule, assessment, activity materials
└── .github/workflows/    ← build and publish to GitHub Pages
```

- **Hosting:** GitHub Pages, one site with `/book/` and `/slides/`, cross-linked per unit.
- **One item bank for ENADE questions**, so the same item can appear in the slides and in the book without being copied.
- **Bilingual implementation:** the slidebook keeps both languages in the same page and the toggle switches between them. The book uses parallel EN/PT pages with a link to "this page in the other language".

---

## 11. How we build it

1. **Refine the plan** (now): coverage map, approaches, class shape, ENADE format.
2. **Prototype one unit**, end to end: book chapter + slidebook + both languages + ENADE sets + activity materials. Set X (how often the question sets come) and the visual style here.
3. **Review and freeze the template.**
4. **Build Units 2–12**, one at a time, from your materials: unit blueprint → your approval → book chapter → slidebook → translation → check.

**[DECIDE]** Which unit to prototype? I'd suggest **Unit 2 or 5**: they are theory-dense, need several interaction types (the value-stick slider, VRIO sorting) and ENADE items, so they test the template harder than Unit 1 would.

---

## 12. Open decisions (summary)

1. Coverage map: anything missing or out of place? What to do with the overloaded Unit 12?
2. Teaching approach per unit, and which two units get AI (proposed: 3 and 11).
3. Class timing for the 5–6 h block.
4. ENADE in the slidebook: instant feedback, instructor-controlled reveal, or both?
5. Pre-class reading and warm-up quizzes: required or optional?
6. Which unit to prototype.
7. PPGA Interativo links: where?
8. Visual identity.
