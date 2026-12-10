---
title: "5.4 Moves, threats and commitment"
---

:::{admonition} In plain words
:class: note
In many games one player moves first and the other answers. To play them well, start at the end: work out what the last player will do, then step back to the first move. This simple method exposes **empty threats**. An incumbent may say it will start a price war if a newcomer enters, but if a war would hurt the incumbent more than sharing the market, the newcomer can call the bluff. To make a threat believable, a firm must change its own incentives in advance, for example by investing in capacity it cannot undo. Paradoxically, a firm can gain by **reducing** its own options.
:::

## Sequential games and game trees

When players move one after the other, and each sees the earlier moves, the game is best drawn as a **game tree** (the *extensive form*). Each branch is a choice; the payoffs are written at the end of each path.

The classic business example is the **entry game** ([](#fig-entry-tree), left). A newcomer is deciding whether to enter a market held by an incumbent. If it stays out, the incumbent keeps the market and earns **100**; the newcomer earns **0**. If it enters, the incumbent chooses how to respond:

- **Fight**: start a price war. Both lose money in the war; the entrant earns **−20** and the incumbent **30**.
- **Accommodate**: keep prices up and share the market. The entrant earns **30** and the incumbent **50**.

(Illustrative profits, in millions of reais, over the life of the market.)

:::{figure} img/fig-5-3-entry-tree.svg
:label: fig-entry-tree
:enumerator: 5.3
:alt: Two game trees side by side. Left, without commitment: the entrant chooses stay out (entrant 0, incumbent 100) or enter; after entry the incumbent chooses fight (entrant minus 20, incumbent 30) or accommodate (entrant 30, incumbent 50). Accommodate and enter are highlighted. Right, with a prior investment in capacity costing 15: stay out gives entrant 0 and incumbent 85; after entry, fight gives entrant minus 20 and incumbent 45, accommodate gives entrant 30 and incumbent 35. Fight and stay out are highlighted.
:width: 100%

The entry game. Left: the incumbent's threat to fight is not credible, so the newcomer enters. Right: after the incumbent commits to extra capacity in advance, fighting becomes its best response, and the newcomer stays out. Thick branches show the choices found by backward induction. Illustrative numbers.
:::

## Backward induction

How should the newcomer decide? It should **look forward and reason back** (section 5.1), starting at the end of the tree.

1. **The last move.** Suppose the newcomer has entered. The incumbent compares fighting (30) with accommodating (50). It will accommodate.
2. **One step back.** The newcomer knows this. If it enters, it will earn 30, not −20. If it stays out, it earns 0. So it enters.

This method, solving the tree from the end to the beginning, is called **backward induction**. Its outcome here is: the newcomer enters, the incumbent accommodates, and the payoffs are 30 for the entrant and 50 for the incumbent.

Now suppose the incumbent's chief executive announces, before the newcomer decides, that "we will fight any entrant to the end". Should the newcomer believe it? Backward induction says no. Once the newcomer is in, fighting costs the incumbent 20 compared with accommodating. A rational incumbent would not carry out the threat. A threat that the threatener would not want to carry out when the moment comes is an **empty threat** (or a non-credible threat). Game theorists, following Reinhard Selten, call the equilibrium found by backward induction **subgame perfect**: it rules out plans that a player would abandon when the time came to act.

The lesson is general: **words are cheap.** What makes a threat or a promise believable is not how loudly it is made but whether the player who makes it will want to keep it.

## Commitment: gaining by tying your hands

How can the incumbent make its threat credible? By changing its own payoffs **before** the newcomer moves, so that fighting really becomes its best response after entry.

Suppose the incumbent invests in a large extra plant before the newcomer decides ([](#fig-entry-tree), right). The plant costs **15**, and the money cannot be recovered. With the extra capacity in place, two things change. Fighting becomes cheaper, because the incumbent can flood the market at low marginal cost: its payoff from fighting rises to **45**. Accommodating becomes worse, because the new plant would sit idle: its payoff from accommodating falls to **35**. If no one enters, the incumbent earns 100 − 15 = **85**.

Solve the new tree backwards:

1. After entry, the incumbent now compares fighting (45) with accommodating (35). It will fight.
2. The newcomer, foreseeing this, compares entering (−20) with staying out (0). It stays out.
3. The incumbent earns **85**, compared with **50** without the investment.

The investment pays not because the extra capacity is ever used, but because it changes what the incumbent **will** do, and the newcomer knows it. This is a **commitment**: an irreversible action that alters a player's own incentives in a way rivals can see. Pankaj Ghemawat (1991) argued that commitment is the essence of strategy: the decisions that matter most are the ones that are hard to undo, because they shape the game for years. Avinash Dixit (1980) showed formally how investment in capacity can deter entry.

Thomas Schelling (1960) gave the idea its most memorable form: in a conflict, the power to bind oneself can be an advantage. An army that destroys the bridge behind it cannot retreat, and its enemy knows it will fight to the end. For firms, losing flexibility can be a source of strength: this is the **value of inflexibility**.

## What makes a commitment work

Not every big investment is a commitment, and not every commitment deters. A commitment changes the rival's behaviour only if it is (Ghemawat, 1991; Besanko et al., 2017):

1. **Visible.** The rival must see it. A secret plant deters no one.
2. **Understood.** The rival must grasp how it changes your incentives.
3. **Irreversible.** If you could easily undo it (sell the plant at full value, cancel the contract without penalty), the rival will expect you to undo it. Sunk costs (Unit 2) are what make commitments credible.
4. **Tied to the response you want.** The investment must make your threatened action more attractive *to you*. Extra capacity makes fighting cheap; an expensive headquarters does not.

Typical commitments in business include **capacity** built ahead of demand, **long-term contracts** with customers or suppliers, **specialised assets** that are only valuable in one market, **public guarantees** (such as promising to match any rival's price), and **reputation**, built by having carried out threats in the past.

Commitment cuts both ways. It deters rivals, but it also locks the firm into a course of action that may turn out to be wrong if demand, technology or regulation change. Section 5.8 and Unit 6 return to this tension between commitment and **flexibility**.

## Reputation, limit pricing and predation

Three related ideas complete the picture.

**Reputation.** An incumbent that faces many potential entrants, one after another, may fight the first one even at a loss, to build a reputation for toughness that deters the rest. Simple backward induction struggles to explain this, but once entrants are unsure what kind of incumbent they face (a "tough" one that likes fighting or a "soft" one that does not), fighting early becomes rational for a soft incumbent too (Milgrom & Roberts, 1982). Reputation is a commitment built from past behaviour rather than from assets.

**Limit pricing.** An incumbent may keep its price below the monopoly level so that entry looks unattractive: a newcomer judges the market by the prices it sees. The strategy only works if the low price **tells** the newcomer something it did not know (for example, that the incumbent's costs are low), because once the newcomer has entered, the incumbent's pre-entry price no longer binds it.

**Predatory pricing.** A dominant firm may cut prices below cost to drive a rival out, planning to raise them once the rival has gone. This is an **abuse of dominant position**, illegal under Brazil's competition law and those of most countries. It is hard to prove, because low prices are also what competition is supposed to produce. Authorities usually ask whether prices were below an appropriate measure of cost and whether the predator could expect to recover its losses later.

:::{admonition} Worked example · Back to the delivery-app war
:class: important
Read the opening case of the unit as an entry game.

- **The leader's position** worked like a commitment. A large network of restaurants and riders, years of data on customers and deep financial backing meant that it could match discounts for a long time. Its costs per order were lower than a newcomer's because of its scale, and its network effects (Unit 9) meant that losing share would hurt it badly. Fighting was therefore a credible response.
- **The challengers' arithmetic** depended on whether they believed the leader would fight. If they expected to be accommodated, entry looked profitable; once the leader matched their discounts, they faced the left-hand branch of a price war with a stronger rival.
- **Exclusivity contracts** with restaurants were another commitment: they made it costly for restaurants to join a newcomer, which is why the competition authority looked at them closely.

**For discussion:** In terms of the entry game, what would a newcomer need in order to make entry pay? (Consider: a different branch of the tree, such as a niche the leader would not defend; a cost advantage; a commitment of its own; or a different game, such as cooperation with restaurants.) *(Facts kept general.)*
:::

:::{admonition} Brazil lens · CADE and the line between competing hard and excluding
:class: hint
Brazilian competition law (Law 12.529/2011) does not forbid a firm from being dominant or from competing aggressively. It forbids **abuse**: conduct whose aim or effect is to exclude rivals or harm competition, such as predatory pricing, exclusivity arrangements that close the market to newcomers, or discrimination against rivals' customers. Many of the commitments in this section sit close to that line. A dominant firm's long exclusive contracts with distributors, retailers or restaurants can be a legitimate way to secure investment, or a way to foreclose the market. CADE judges case by case, looking at the firm's market share, the duration and coverage of the contracts, and their effect on entry.
:::

:::{admonition} Go deeper · The chain-store paradox
:class: seealso
Reinhard Selten (1978) imagined a chain store with branches in twenty towns, facing a potential entrant in each town, one after another. In the last town, there is no future to protect, so the chain will accommodate; the entrant knows it and enters. In the nineteenth town, the chain knows it will accommodate in the twentieth anyway, so fighting now builds no useful reputation: it accommodates again. Reasoning backwards, the chain accommodates in every town, and every entrant enters. Most people find this conclusion implausible, and Selten himself called it a paradox. The resolution came from adding a little uncertainty about the chain's type (Milgrom & Roberts, 1982; Kreps & Wilson, 1982): if entrants cannot be sure the chain is soft, fighting early becomes worthwhile. Small doubts about a player's intentions can have large effects on how a game is played.
:::

:::{admonition} Questions for thought
:class: important
1. In the entry game without commitment, how high would the incumbent's payoff from fighting have to be for its threat to be credible? Would the newcomer then enter? Explain with backward induction.
2. A low-cost airline announces that it has ordered 50 new aircraft to be delivered over five years. How could this order act as a commitment? What would make it more, or less, credible to its rivals?
3. "Flexibility is always valuable." Use this section to argue against the statement, and then give one situation in which it is right.
:::
