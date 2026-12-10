---
title: "5.5 Repeated games and tacit collusion"
---

:::{admonition} In plain words
:class: note
The prisoner's dilemma of section 5.2 assumed that the rivals meet only once. Real rivals meet again and again: every week, every season, in every town. That changes the game. A firm that cuts its price today gains a little now but may start a war that costs it much more later. When the future matters enough, rivals can keep prices high **without ever talking to each other**. Economists call this **tacit collusion**. It is good for the firms and bad for their customers, and it sits on a delicate legal line: agreeing to fix prices is a crime, but merely reacting to rivals' prices is not.
:::

## The shadow of the future

Return to the two filling stations. In a single week, each station's dominant strategy is to cut its price. But the stations face each other every week, for years. Suppose each owner follows a simple rule: **keep the price high as long as the other does; if the other ever cuts, cut forever after.** Economists call this a **trigger strategy** (or "grim trigger").

Is it worth breaking the truce? Compare the two paths for Station A ([](#fig-repeated)):

- **Keep the price high**: earn **10** this week, and 10 every week after.
- **Cut this week**: earn **14** this week, then **6** every week after, because Station B will cut in response and the war never ends.

Cutting gains **4** once and loses **4** every week afterwards. Whether that is a good trade depends on how much the owner cares about the future. If next week's profit counts almost as much as this week's, the future losses easily outweigh the one-off gain, and the truce holds. If the owner values only the present (because the station may close, the market may disappear or the owner badly needs cash now), the one-off gain wins.

:::{figure} img/fig-5-4-repeated.svg
:label: fig-repeated
:enumerator: 5.4
:alt: A step chart of weekly profit over twelve weeks. A flat line at 10 shows the path of keeping the price high. A second path jumps to 14 in week 1 and then drops to 6 for all later weeks. The area between 10 and 14 in week 1 is shaded as the one-off gain; the areas between 6 and 10 in later weeks are shaded as the losses that follow.
:width: 85%

The shadow of the future. Cutting the price wins a one-off gain (week 1) but triggers a price war that lowers profits in every later week. When the future weighs enough, keeping prices high is the better plan. Illustrative numbers from the filling-station game.
:::

With a little algebra, the condition can be made precise. Let *d* (between 0 and 1) be the weight the owner gives to next week's profit compared with this week's, a *discount factor* that reflects both the interest rate and the chance that the game continues. Cooperation is worth more than cheating when

10 + 10d + 10d² + … ≥ 14 + 6d + 6d² + …

which works out as **d ≥ (14 − 10) ÷ (14 − 6) = 0.5**. In general, cooperation can be sustained when *d* is at least (temptation − reward) ÷ (temptation − punishment). The bigger the temptation to cheat, the more the future must weigh; the harsher the punishment, the less it must weigh. Robert Axelrod (1984) called this the **shadow of the future**.

## Two consequences

**First, the end of the game matters.** If both owners know that the stations will close in exactly twelve weeks, the truce unravels. In the last week there is no future to protect, so both cut. In the eleventh week, both know that the twelfth will be a war anyway, so there is nothing to protect there either, and both cut. Reasoning back, both cut from the first week. Cooperation needs a future with **no known end**. This is one reason why firms in declining industries, or firms about to exit, often start price wars.

**Second, the folk theorem.** Repeated games usually have **many** equilibria: full cooperation, full war, and everything in between can be sustained by suitable threats. Game theorists call this result the "folk theorem", because it was known informally before anyone published it. It is a reminder that in repeated games, theory alone rarely tells us which outcome will occur. History, expectations and focal points decide.

## Tit for tat

In the early 1980s Robert Axelrod (1984) invited researchers to submit computer programs that would play a repeated prisoner's dilemma against each other. The winner, in both rounds of the tournament, was the simplest program entered: **tit for tat**, submitted by Anatol Rapoport. It cooperates in the first round and then copies whatever the other player did in the previous round. Axelrod drew four lessons from its success, which apply surprisingly well to business relationships (Powell, 2006):

1. **Be nice**: do not be the first to defect.
2. **Retaliate**: answer defection at once, so that cheating does not pay.
3. **Forgive**: return to cooperation as soon as the other does, so that wars do not last for ever.
4. **Be clear**: behave in a way the other can understand and predict.

The same lessons appear in alliances, supplier relationships and joint ventures (Unit 12), where cooperation, not collusion against customers, is the goal.

## When is tacit collusion likely?

The condition *d ≥ 0.5* is abstract, but it points to concrete features of an industry. Tacit collusion is **more likely** when (Besanko et al., 2017):

- **There are few firms.** Each firm's share of the collusive profit is larger, and monitoring is easier.
- **Prices are transparent.** If cheating is seen at once, punishment comes at once, and the gain from cheating is small. Prices posted on signs, in apps or on websites make collusion easier.
- **Interaction is frequent and orders are small.** Many small sales mean that a cheater gains little before being caught. Large, rare contracts (a big tender, an annual supply deal) make cheating tempting.
- **Firms are similar** in costs, products and capacity, so they agree implicitly on what the "right" price is.
- **Demand is stable and entry is hard.** Unstable demand makes it hard to tell a rival's price cut from a fall in demand; easy entry brings in firms that are not part of the truce.
- **Firms meet in many markets.** **Multimarket contact** lets a firm punish a rival in one market for cheating in another, which makes cheating less attractive everywhere (Bernheim & Whinston, 1990). Section 5.6 returns to this "mutual forbearance".

Some business practices make tacit collusion easier and are known as **facilitating practices**: **price leadership** (one firm announces a price change and the others follow), **advance announcements** of price increases, **meet-the-competition clauses** ("we match any lower price"), which remove the gain from undercutting, and **exchanges of detailed information** through trade associations. A promise to match any rival's price looks like a gift to customers; game theory shows that it may protect high prices, because it tells rivals that undercutting will win them no customers.

:::{admonition} Worked example · How transparency changes the condition
:class: important
In the filling-station game, cheating is noticed within a week. Suppose instead that the stations sell fuel under contracts to transport companies, with secret discounts, and a rival learns about a discount only after **four** weeks.

A station that cuts now earns 14 for four weeks before the war starts, instead of one week. The temptation is four times as long, while the punishment is the same. With the same discount factor, a truce that was stable when cheating was seen within a week may now collapse.

This is why competition authorities worry about information exchanges between rivals and about platforms that make every price visible to every competitor in real time, and why firms in industries with secret, negotiated prices (large industrial contracts, for example) find tacit collusion hard. *(Illustrative reasoning, not a precise calculation.)*
:::

## Tacit collusion and the law

There is a sharp legal difference between two things that can look alike in the data.

- **Explicit collusion** (a **cartel**) is an agreement between competitors to fix prices, share markets, rig bids or limit output. In Brazil it is both an administrative offence under the competition law (Law 12.529/2011), punished by CADE with heavy fines, and a crime. Cartels are the most serious infringement in competition law everywhere.
- **Tacit collusion**, also called **conscious parallelism**, is when firms independently observe each other and keep prices high, without any agreement. By itself it is usually **not illegal**: firms cannot be punished for watching their rivals and drawing sensible conclusions. But the facilitating practices that support it (exchanges of sensitive information, coordinated announcements) can be investigated as evidence of an agreement or as illegal conduct in their own right.

The difficulty for authorities is that parallel prices are also what perfect competition produces: in a competitive market for an identical product, all firms charge the same price too. The question is never "are prices similar?" but "how did they become similar, and do they stay above cost?"

:::{admonition} Brazil lens · Leniency: a prisoner's dilemma designed by the State
:class: hint
Since 2000, Brazil's competition authority has run a **leniency programme**. The first member of a cartel to confess and cooperate with the investigation can obtain immunity from fines and from criminal prosecution; later confessors get smaller reductions under settlement agreements. The programme turns the cartel back into a one-shot prisoner's dilemma: each member knows that if it stays silent and another confesses first, it will bear the full penalty. The race to confess makes cartels less stable and easier to uncover. CADE has used leniency and settlements in many of its largest cases, including cartels in cement, fuel retail in several cities, auto parts and public works contracts. *(Cases kept general; see the planning notes.)*
:::

:::{admonition} Go deeper · Why do cartels break down?
:class: seealso
Even explicit cartels, which can meet, talk and plan, often collapse. The same forces that make tacit collusion fragile are at work: each member is tempted to sell a little more at the agreed price, secret discounts are hard to detect, demand falls, new producers appear, and members disagree about how to share the market. The history of the OPEC oil cartel is a long sequence of agreements on production quotas, cheating by members and price collapses. The lesson for strategy students is not how to collude (it is illegal and, often, unstable) but how to recognise the structural conditions under which rivals are likely to compete hard or softly, because those conditions shape the returns of every firm in the industry.
:::

:::{admonition} Questions for thought
:class: important
1. In the filling-station game, suppose the gain from cheating rises to 18 (instead of 14), with everything else the same. What is the new minimum discount factor for cooperation? What does that tell you about industries where one big order can make a firm's year?
2. A supermarket chain advertises: "Found it cheaper elsewhere? We match the price and give you a 10% discount." Explain why customers like this promise, and why a competition economist might not.
3. Which features of the market for cement in a Brazilian region make tacit collusion more likely, and which make it less likely?
:::
