---
title: "6.7 Heuristics and real options"
---

:::{admonition} In plain words
:class: note
Sections 6.3 and 6.4 treated heuristics as sources of error. But managers cannot avoid shortcuts: strategic problems are too complex to calculate. Good heuristics, used in the right setting, are **tools**, not mistakes. Experienced firms develop **simple rules** that help them act fast and well. When the future is very uncertain, a second tool helps: **real options reasoning**. Instead of betting everything at once, invest a little to learn, keep the right to expand if things go well, and limit the loss if they do not.
:::

## Heuristics as tools

Strategy is full of heuristics. "Be number one or two in every market." "Never compete on price with a larger rival." "Enter new countries through a partner first." "Do not acquire a company bigger than a third of our size." These rules simplify complex problems into something a team can understand, remember and act on.

Bruce Kogut and Nalin Kulatilaka (2006) argued that a good strategic heuristic has four qualities:

1. it is **easy to use**;
2. it is **easy to communicate**;
3. it points in a **better direction** than the rules currently in use;
4. it **motivates** the people who must carry out the strategy.

They described the Boston Consulting Group's growth–share matrix as the canonical example. It needs only two pieces of information (market growth and relative market share), its four categories (stars, cash cows, question marks and dogs) are easy to remember, and it tells managers what to do with each business. Its drawback, they noted, is that it often points in the wrong direction: it rests on a theory that scale and experience drive costs and profits, which holds in some industries and not in others (Unit 11). A heuristic is only as good as the fit between its hidden theory and the situation in which it is used. Simon's scissors (section 6.1) again: the same rule can be wise in one environment and foolish in another.

## Simple rules learned from experience

Christopher Bingham and Kathleen Eisenhardt (2011) studied how technology firms learned to enter new countries. Over time, the firms developed **simple rules** from their experience, which grew into a portfolio of rules of different kinds:

| Kind of rule | What it says | Example |
|---|---|---|
| **Selection** | Which opportunities to pursue | "Enter only countries where we already have a large customer" |
| **Procedural** | How to carry out an opportunity | "Hire a local country manager before opening an office" |
| **Temporal** | When and in what order | "Enter one country at a time; wait six months before the next" |
| **Priority** | How to rank opportunities | "Large markets before small ones" |

The firms that learned most did not accumulate ever more complex procedures. Their rules became **more abstract and fewer** as they learned, and they also learned *when not* to apply a rule. Bingham and Eisenhardt called these **rational heuristics**: simple rules that are rational precisely because they are adapted to an uncertain environment in which detailed calculation is impossible or unreliable.

The lesson balances sections 6.3 and 6.4. Heuristics produce biases when they are used in settings for which they were not built, or when they replace judgment entirely. They produce good, fast decisions when they come from relevant experience and are tested against evidence. The task of a strategist is not to abandon heuristics but to **choose, test and revise** them.

## Real options reasoning

Section 5.8 contrasted commitment and flexibility, and showed (in the Movel example) that flexibility is worth more when the future is uncertain. **Real options reasoning** gives that idea a framework.

In finance, an **option** is the right, but not the obligation, to buy or sell an asset at a set price in the future. A **real option** is the same idea applied to business investments: the right, but not the obligation, to take an action later, such as expanding a plant, entering a market or launching a product, once more is known (Bowman & Hurry, 1993; McGrath, 1999). Common real options include:

- **the option to wait**: delay an investment until uncertainty is resolved;
- **the option to stage**: invest step by step, deciding at each step whether to continue;
- **the option to expand**: a small initial investment that creates the opportunity to invest more if things go well;
- **the option to abandon**: the ability to stop and recover part of the investment if things go badly;
- **the option to switch**: the ability to change inputs, outputs or processes as conditions change.

Real options change how a manager sees an investment. A traditional net present value analysis asks: *if we commit to this project today, what is it worth?* Real options reasoning asks: *what is the best sequence of decisions, given that we will learn along the way?* A project with a negative value if done all at once may be worth starting as a small first step, because the first step buys **information** and the **right to continue**.

:::{figure} img/fig-6-4-staging.svg
:label: fig-staging
:enumerator: 6.4
:alt: A decision tree comparing two ways to enter a new market. Top branch, commit now: invest 100; with 40% probability demand is high and the project is worth 220; with 60% probability demand is low and it is worth 40; expected value 112, net 12. Bottom branch, stage: invest 15 in a pilot; if demand is high (40%), invest 100 more for a value of 220; if low (60%), stop and recover 5; expected value 0.4 times 120 plus 0.6 times 5 minus 15, net 36.
:width: 100%

Committing at once versus staging the investment. The pilot costs money and delays the full launch, but it lets the firm avoid the large investment in the low-demand case. Illustrative numbers in R\$ million; discounting and the cost of delay are ignored for simplicity.
:::

## Real options and behavioral strategy

Real options are not only a valuation method. They are also a **behavioral remedy**. Rita McGrath (1999) argued that entrepreneurs and firms can "fall forward": by designing ventures as a series of small, bounded bets, they limit the cost of the failures that are bound to happen, and they learn from each one. This counters several biases of this unit at once:

- **Overconfidence and the planning fallacy** (6.3): staging admits that the forecast may be wrong.
- **Escalation of commitment** (6.4): each stage is a planned point at which to stop, decided **in advance**, before sunk costs and self-justification take hold.
- **The myopia of learning** (6.6): small exploratory bets make exploration affordable alongside exploitation.

Real options have their own behavioral trap, though. Options are only valuable if they are **exercised correctly**: expanded when the signals are good and **abandoned** when they are bad. Kogut and Kulatilaka (2006) noted that managers are often reluctant to "kill an option", because of the same overconfidence and escalation that options are meant to counter. A portfolio of pilots that are never stopped is not a portfolio of options; it is a portfolio of commitments made in small instalments.

:::{admonition} Worked example · Commit or stage?
:class: important
*Sabor do Campo* (illustrative), a food company from the South, considers entering the Northeast with a full regional distribution network costing **R\$ 100 million**. The marketing team believes demand could be high (network worth R\$ 220 million) or low (worth R\$ 40 million); the outside view from similar regional entries suggests a **40%** chance of high demand.

**Commit now.** Expected value = 0.4 × 220 + 0.6 × 40 = 88 + 24 = R\$ 112 million, for a cost of R\$ 100 million. Net: **+R\$ 12 million**, with a 60% chance of losing R\$ 60 million.

**Stage.** First, spend **R\$ 15 million** on a one-year pilot in two cities, which will reveal whether demand is high or low. If high, invest the R\$ 100 million (net value 220 − 100 = 120). If low, stop and sell the pilot's assets for R\$ 5 million. Expected value = 0.4 × 120 + 0.6 × 5 − 15 = 48 + 3 − 15 = **+R\$ 36 million**, and the worst case is a loss of R\$ 10 million.

**What the numbers leave out.** The one-year delay may cost market share if a rival moves first (section 5.7); a pilot in two cities may not represent the whole region; and the company must be willing to stop if the pilot disappoints. *(Illustrative; discounting and the cost of delay are ignored.)*
:::

:::{admonition} Brazil lens · Testing before scaling
:class: hint
Many Brazilian retailers and consumer-goods firms expand into new regions or formats through pilots: a handful of stores of a new format, a single city for a new delivery service, one product line in a new channel. The approach is a practical form of real options reasoning. It is most valuable in a country of continental size and great regional diversity, where a format that works in São Paulo may fail in Belém, and the outside view from one region may say little about another.
:::

:::{admonition} Go deeper · Valuing real options
:class: seealso
Financial option-pricing models, such as the Black–Scholes formula, can in principle be adapted to value real options, and Dixit and Pindyck (1994) developed the economic theory of investment under uncertainty on this basis. In practice, real options are hard to value precisely: the underlying asset is not traded, its volatility is hard to estimate, and the options often interact. Many managers and researchers therefore use real options as a **way of reasoning** rather than a formula: structure the decision as a tree, identify the points at which you will learn and the choices you will have, and value flexibility at least approximately, as in [](#fig-staging).
:::

:::{admonition} Questions for thought
:class: important
1. Write down a strategic heuristic used by a firm or organisation you know. Assess it against Kogut and Kulatilaka's four qualities. In what environment would it give the wrong direction?
2. In the Sabor do Campo example, what probability of high demand would make committing now as attractive as staging? What does this tell you about when real options matter most?
3. Why might a firm with many pilot projects fail to gain the benefits of real options? What would you change in its decision process?
:::
