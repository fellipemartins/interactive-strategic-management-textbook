---
title: "10.2 Transaction cost economics"
---

:::{admonition} In plain words
:class: note
A contract cannot foresee everything, and people may take advantage of gaps when it pays them. This matters most when one party has made an investment that is worth much less outside the relationship: once the investment is sunk, the other party can demand better terms, a problem called **holdup**. Knowing this, firms avoid such investments or protect them, through long-term contracts, shared ownership or by doing the activity themselves. **Transaction cost economics** predicts which arrangement fits which transaction.
:::

## From Coase to Williamson

Coase (1937) argued that firms exist because using the market has costs (section 2.1). But he did not say which costs, or when they would be high. Oliver Williamson (1975, 1985) turned the idea into a theory that could be tested, and in 2009 he shared the Nobel Prize in economics for it. His starting point is the **transaction**: a transfer of a good or service across a technologically separable interface, for example from the maker of a part to the assembler of a product. The question is how each transaction should be **governed**: through the market, through the hierarchy of a firm, or through something in between (section 10.1).

Williamson built his theory on two assumptions about people:

- **Bounded rationality.** People intend to be rational but have limited information and limited capacity to process it (section 6.1). They cannot foresee every situation, so contracts are always **incomplete**.
- **Opportunism.** Some people, some of the time, pursue their self-interest "with guile": they may hide information, mislead or break promises when it pays. Since we cannot easily tell who will behave this way, contracts must protect against it.

If people were fully rational, they could write complete contracts. If nobody were opportunistic, incomplete contracts would not matter, because the parties would fill the gaps in good faith. It is the combination that makes governance a problem.

## Three dimensions of a transaction

Williamson argued that transactions differ in three ways that affect how they should be governed.

**Asset specificity.** An asset is **specific** to a transaction when it is worth much less in its next-best use. Williamson listed several kinds:

- **site specificity**: facilities located next to each other to save on transport or storage, such as a power station built beside a coal mine;
- **physical specificity**: equipment or tools designed for one customer's product, such as the moulds for a particular car door;
- **human specificity**: skills and knowledge that are valuable mainly inside one relationship, such as an engineer's knowledge of a client's systems;
- **dedicated assets**: general-purpose capacity built to serve one buyer, which would be idle without it;
- **brand capital**: the value of a shared brand, which one party can damage at the expense of the others;
- **temporal specificity**: when timing is critical, so that a delay by one party causes large losses to the other.

**Uncertainty.** The more uncertain the future, the harder it is to write a contract that covers all the situations that might arise, and the more often the parties will need to adapt and renegotiate.

**Frequency.** A transaction that happens once rarely justifies special governance; one that recurs often can justify the cost of building a specialised arrangement, and repeated dealings also discourage opportunism, because the cheater loses future business.

## Holdup and the fundamental transformation

Before a contract is signed, a buyer may choose among many suppliers. Williamson's insight was that once one supplier is chosen and makes specific investments, the situation changes: buyer and supplier are now locked into each other. He called this the **fundamental transformation** from a large-numbers to a small-numbers relationship. Each side can now threaten the other, and contracts cannot fully prevent it.

Benjamin Klein, Robert Crawford and Armen Alchian (1978) explained the logic with the idea of **appropriable quasi-rent**: the difference between what a specific asset earns in the relationship and what it would earn in its next-best use. Because the owner of the asset would stay in the relationship as long as it earns more than in the alternative, the other party can try to capture that difference by renegotiating the price. This is **holdup**.

:::{admonition} Worked example · Holdup in a chicken barn
:class: important
An illustrative grower, Dona Lúcia, is invited by an integrator to build a modern chicken barn. The figures, per year, are:

| | R\$ thousand per year |
|---|---|
| Payment promised by the integrator | 330 |
| Operating costs (labour, energy, upkeep) | 180 |
| Capital cost of the barn (loan payments over its life) | 120 |
| **Profit if the promise is kept** | **30** |
| What the barn could earn in its next-best use (for example, rented as storage) | 10 |

Before she builds, Dona Lúcia compares the investment with her alternatives: she will build only if she expects to earn at least the capital cost. After she builds, the loan payments must be made anyway, and the barn is **sunk**. She will now keep raising chickens as long as the payment covers her operating costs plus what the barn could earn elsewhere: 180 + 10 = R\$ 190 thousand.

The **quasi-rent** is 330 − 190 = R\$ 140 thousand a year. In principle, the integrator could cut the payment to just above R\$ 190 thousand, and Dona Lúcia would still be better off continuing than stopping. She would lose money overall, because she could not pay for the barn, but stopping would be even worse.

No integrator needs to behave this badly for the problem to matter. If Dona Lúcia **fears** it, she will not build, or she will demand protection first: a long contract, a guaranteed minimum number of batches, a say in how results are measured, or a law that gives her rights. If no protection is credible, the investment does not happen, even though it would create value for both. That is the real cost of holdup: **underinvestment**.
:::

## Which governance for which transaction?

The theory's prediction is called **discriminating alignment**: transactions, which differ in their attributes, should be matched with governance structures, which differ in their costs and abilities. Markets are cheap to run and give strong incentives, because each party keeps its own profit, but they adapt poorly when parties are locked in. Hierarchies adapt well through authority, because the firm can order changes rather than negotiate them, but they cost more to run and weaken incentives. Hybrids, such as long-term contracts and alliances, lie in between (Williamson, 1991).

:::{figure} img/fig-10-2-governance-costs.svg
:label: fig-governance-costs
:enumerator: 10.2
:alt: A chart with asset specificity on the horizontal axis and governance cost on the vertical axis. Three lines rise from left to right: the market line starts lowest but rises steeply; the hybrid line starts higher and rises less steeply; the hierarchy line starts highest and rises least. The market line is cheapest at low specificity, the hybrid at intermediate specificity, and the hierarchy at high specificity. The two crossing points are marked k1 and k2.
:width: 85%

Governance costs and asset specificity. Each form of governance is cheapest over a range of asset specificity. Illustrative. Based on Williamson (1991).
:::

[](#fig-governance-costs) summarises the argument. When assets are generic, the market is cheapest: if a partner misbehaves, the other can walk away at little cost. As specificity rises, holdup becomes more dangerous and the market's costs rise quickly. Hybrids add safeguards, and above a certain level of specificity full integration becomes the cheapest way to govern the transaction. High uncertainty steepens the curves, because more adaptation is needed, and pushes transactions towards hierarchy sooner.

## The evidence

Transaction cost economics has been tested more than most theories in strategy. Kirk Monteverde and David Teece (1982) studied which components US carmakers made themselves and found that components requiring more engineering knowledge specific to the carmaker were more likely to be made in-house. Paul Joskow (1987) studied contracts between coal mines and power stations in the US and found that when the power station was built next to the mine, contracts were much longer, and that "mine-mouth" plants were often owned by the same company as the mine. Many later studies found similar patterns in industries from aerospace to trucking.

Reviews have found broad but uneven support. Robert David and Shin-Kap Han (2004) examined dozens of empirical studies and concluded that the evidence favoured the theory on asset specificity, but was mixed on uncertainty and frequency, and that studies often measured the same concepts in different ways. The theory predicts the direction of choices better than their exact level.

:::{admonition} Brazil lens · Sugarcane: site specificity in the field
:class: hint
Sugarcane must be crushed soon after it is cut, or its sugar content falls. A mill therefore depends on cane grown within a short distance, and the cane growers near a mill depend on that mill: there is often no other buyer within reach. This is **site specificity** combined with **temporal specificity**, and it puts both sides at risk of holdup: the mill could pay less once the cane is planted, and the growers could withhold supply at harvest time.

Brazilian sugar and ethanol mills have used a mix of governance forms. Many grow a large part of their cane themselves, on their own or leased land; others buy from independent growers under multi-year contracts. For decades, payments to independent growers in São Paulo have been based on a shared formula that pays for the sugar content of the cane, measured in laboratories that both sides can check, and that links the price to the prices of sugar and ethanol. The formula is a safeguard: it reduces disputes over measurement and price, and makes it safer for growers to invest in a crop that only nearby mills can buy.
:::

:::{admonition} Go deeper · The Fisher Body story and its critics
:class: seealso
The best-known example of holdup is the relationship between General Motors and Fisher Body, which made car bodies. In 1919 the firms signed a ten-year contract under which GM would buy nearly all its closed bodies from Fisher, at a price set by a cost-plus formula. As demand grew, GM wanted Fisher to build plants next to its assembly lines; Fisher, the story goes, refused and exploited the formula, until GM bought the company in 1926. Klein, Crawford and Alchian (1978) presented this as a classic case of holdup solved by integration.

Later research questioned the story. Ronald Coase (2000), Robert Freeland (2000) and Ramon Casadesus-Masanell and Daniel Spulber (2000) went back to the archives and found that relations between the firms were generally good, that Fisher did build plants near GM's, and that GM bought Fisher mainly to secure the talents of the Fisher brothers as managers. The debate shows two things: how much a theory's teaching rests on a few vivid cases, and how valuable it is to check the history before using it as evidence.
:::

:::{admonition} Questions for thought
:class: important
1. Give a Brazilian example of each type of asset specificity. In each case, who is at risk of holdup, and what protects them?
2. Use the chicken-barn example to explain why the fear of holdup can lead to underinvestment, even if nobody ever behaves opportunistically.
3. Using [](#fig-governance-costs), explain how an increase in uncertainty would change the choice between market, hybrid and hierarchy.
:::
