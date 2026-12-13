---
title: "5.2 Simultaneous games"
---

<!-- slides-link -->
:::{margin}
🔗 [This section in the class slidebook](../../slides/unit-05/index.html#s-m1)
:::
<!-- slides-link -->

:::{admonition} In plain words
:class: note
In many competitive situations, rivals decide at the same time, or at least without knowing what the other has decided: fees for the next semester, prices for a tender, a product launch. These games can be written as a table of payoffs. Two ideas help solve them. A **dominant strategy** is a choice that is best whatever the rival does. A **Nash equilibrium** is a pair of choices from which neither player wants to move, given what the other is doing. The most famous result is uncomfortable: rivals who each act sensibly can end up in an outcome that is bad for both, which is why price wars are so common.
:::

## The payoff matrix

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: Match 1 · The crossroads](../../slides/unit-05/index.html#s-m1)
:::
<!-- slides-link -->

Two filling stations face each other at a busy crossroads on the edge of a city. Their fuel is the same, and drivers see both prices from the road. Each week, each owner decides whether to keep a **high** price or cut to a **low** one. Their weekly profits (illustrative, in thousands of reais) depend on both choices:

- If both keep prices high, they share the market at a good margin: **10 each**.
- If one cuts and the other does not, the one that cuts takes most of the drivers: it earns **14**, and the other earns only **4**.
- If both cut, they share the market again, but at a thin margin: **6 each**.

A game in which players choose at the same time is usually written as a **payoff matrix** ([](#fig-pd-matrix)). Each cell shows the payoff of the row player (Station A) first and the column player (Station B) second.

:::{figure} img/fig-5-1-pd-matrix.svg
:label: fig-pd-matrix
:enumerator: 5.1
:alt: A two-by-two payoff matrix. Rows are Station A's choices, high price and low price; columns are Station B's choices. The cells read: high-high 10 and 10; A high and B low 4 and 14; A low and B high 14 and 4; low-low 6 and 6. The low-low cell is shaded as the equilibrium, and the high-high cell is marked as better for both.
:width: 80%

The pricing dilemma of two filling stations. Each station does better by cutting, whatever the other does, so both cut and earn 6, although both would earn 10 if both kept prices high. Illustrative numbers.
:::

## Dominant strategies

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: The game, as a table](../../slides/unit-05/index.html#s-matrix)
:::
<!-- slides-link -->

Put yourself in Station A's place and reason case by case.

- **If B keeps its price high**, A earns 10 by keeping its price high and 14 by cutting. Cutting is better.
- **If B cuts**, A earns 4 by keeping its price high and 6 by cutting. Cutting is better again.

Whatever B does, A is better off cutting. A choice that is best whatever the rival does is a **dominant strategy**. When a player has one, the analysis is easy: it should play it, and we can predict that it will. The game is symmetric, so B reasons the same way. Both cut, and both earn 6.

The opposite idea is just as useful. A **dominated strategy** is one that is worse than some other choice whatever the rival does. A rational player never plays it, and its rivals can rule it out. In larger games, with three or more options each, striking out dominated strategies one after another (*iterated elimination*) often shrinks a confusing table to a simple one. The logic is the one from section 5.1: before deciding what to do, ask what your rival would never do.

## Nash equilibrium

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: The game, as a table](../../slides/unit-05/index.html#s-matrix)
:::
<!-- slides-link -->

Many games have no dominant strategy: what is best for me depends on what you do. For these we need a more general idea. A **Nash equilibrium** is a combination of choices, one for each player, such that **no player can do better by changing its own choice while the others keep theirs** (Nash, 1950). Each player is doing the best it can, given what the others are doing.

A practical way to find the equilibria of a small game is to mark each player's **best response** to each choice of the rival. For Station A: if B plays high, A's best response is low; if B plays low, A's best response is low. Do the same for B. A cell where both choices are best responses to each other is a Nash equilibrium. In the filling-station game there is only one: **(low, low)**.

The equilibrium is a prediction, not a recommendation. It says where sensible players are likely to end up, and why they stay there: once both have cut, neither gains by raising its price alone.

## The prisoner's dilemma

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: The game, as a table](../../slides/unit-05/index.html#s-matrix)
:::
<!-- slides-link -->

The filling-station game has the structure of the **prisoner's dilemma**, the most famous game in the social sciences. Its name comes from a story about two suspects questioned separately, each offered a lighter sentence for betraying the other. The structure is always the same:

1. Each player has a dominant strategy (cut the price, betray the partner).
2. When both play it, both end up worse off than if both had held back.

There is no mistake in either player's reasoning. Each makes the best choice for itself, and together they produce an outcome that both regret. **Individual rationality and collective rationality point in different directions.**

The dilemma explains a great deal of business behaviour:

- **Price wars** in industries with similar products and transparent prices (Unit 4: fuel, airlines, cement), which the firms involved often describe as "irrational" but which follow from the structure of the game.
- **Advertising races**, in which rival brands spend heavily to cancel each other's campaigns, and the market barely moves.
- **Capacity races**, in which each firm adds capacity to avoid falling behind, and the industry ends up with too much.
- **Promotions and loyalty schemes** that each firm launches defensively and that mostly transfer value to customers.

It also explains why the dilemma is good news for customers and why competition law protects it. The station owners would like to agree to keep prices high. That agreement, a **cartel**, is illegal in Brazil and almost everywhere else. Section 5.5 shows when firms can escape the dilemma without an agreement, and why that worries competition authorities too.

## Coordination games

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: The game, as a table](../../slides/unit-05/index.html#s-matrix)
:::
<!-- slides-link -->

Not every game is a dilemma. Suppose two appliance makers must each choose a connector standard for a new range of smart devices, A or B. Each prefers the standard it developed, but both lose heavily if they choose different standards, because customers will not buy devices that do not work together. Payoffs: both choose A, **8 for the first firm and 6 for the second**; both choose B, **6 and 8**; different standards, **0 and 0**.

This game has **two** Nash equilibria: both choose A, and both choose B. Both are coordination outcomes. The difficulty is not that the players want to fight; it is that they need to choose the **same** thing, and each prefers a different one. The old classroom name for this game, the "battle of the sexes", tells the story of a couple who want to spend the evening together but prefer different shows; going separately is the worst outcome for both.

How do players end up at one equilibrium rather than the other? Schelling (1960) showed the importance of **focal points**: an option that stands out, for reasons of history, prominence or fairness, and that each expects the other to expect. In business, focal points come from industry custom, from a standard-setting body, from the largest player's choice, or from whoever **moves first** and makes its choice visible. Coordination games are central to technology standards and platforms (Unit 9).

## Chicken

<!-- slides-link -->
:::{margin}
🔗 [In the slidebook: The game, as a table](../../slides/unit-05/index.html#s-matrix)
:::
<!-- slides-link -->

A third classic game is **chicken**. Two firms are each deciding whether to build a large plant for a new product, in a market big enough for only one. If one builds and the other stays out, the builder earns a good profit (say **10**) and the other earns **0**. If neither builds, both earn **0**. If both build, both lose heavily (say **−5** each), because the market cannot absorb both plants.

Chicken also has two equilibria: one firm builds and the other stays out. Each firm wants to be the one that builds. The game is won by the player that convinces the other that it **will** build no matter what: by moving first, by signing contracts, by announcing the plant in public. Powell (2006) calls this the logic of **pre-commitment**: the player that ties its own hands wins. Section 5.4 develops the idea.

:::{admonition} Worked example · Three games, three questions
:class: important
For any two-player game with two choices each, ask three questions in order:

1. **Does either player have a dominant strategy?** If so, it will play it. *Filling stations: yes, both cut.*
2. **Where are the Nash equilibria?** Mark the best responses. *Filling stations: one equilibrium (low, low). Standards: two equilibria (A, A) and (B, B). Chicken: two equilibria, in each of which one firm builds.*
3. **Is the equilibrium good for the players?** Compare it with the other cells. *Filling stations: no, both would prefer (high, high), but it is not an equilibrium. Standards and chicken: each equilibrium is good for both compared with a mismatch, but one player prefers one equilibrium and the other prefers the other.*

The three questions point to three different managerial problems: escaping a dilemma (section 5.5), coordinating on a standard (Unit 9), and winning a race to commit (section 5.4).
:::

:::{admonition} Brazil lens · A dilemma at every crossroads
:class: hint
Fuel retail in Brazil fits the filling-station game closely: a homogeneous product, prices on large signs visible from the road and online, and many stations close to each other. Two outcomes are common. In some places price wars break out, as the game predicts. In others, prices are suspiciously similar and stable, and CADE has investigated and condemned groups of stations in several cities for coordinating them. Both outcomes are possible in the same industry because the one-shot game is not the whole story: stations meet each other every day, for years. Section 5.5 explains why that matters.
:::

:::{admonition} Go deeper · Mixed strategies: football penalties
:class: seealso
Some games have no equilibrium in which each player makes a fixed choice. In a penalty kick, if the kicker always shoots to the left, the goalkeeper will always dive left; if the goalkeeper always dives left, the kicker will shoot right. The equilibrium is a **mixed strategy**: each player randomises, choosing each side with a probability that leaves the other indifferent. Ignacio Palacios-Huerta (2003) studied over a thousand penalty kicks in professional football and found that kickers and goalkeepers behave very close to the predictions of the theory. In business, mixed strategies appear when being predictable is costly: tax and health inspections, random quality audits, the timing of promotions that rivals would otherwise anticipate.
:::

:::{admonition} Questions for thought
:class: important
1. Rework the filling-station game with these payoffs: both high 10 each; one cuts 11 and the other 7; both low 6 each. Does either station still have a dominant strategy? Where is the equilibrium? What changed in the story?
2. Two universities in the same city must choose the dates of their entrance exams. Each wants to avoid a clash with the other, but each prefers the earlier weekend. What kind of game is this? How might it be resolved?
3. Explain why the prisoner's dilemma is good for consumers. Can you think of a situation in which it is bad for society as a whole?
:::
