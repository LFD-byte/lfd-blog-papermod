---
title: "MULTI-evolve: Directed Protein Evolution from ~200 Measurements"
date: 2026-12-04T23:53:00+04:00
draft: false
tags: ["Proteins", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["Arc Institute Models at a Glance"]
description: "Combines protein language models with a small set of single- and double-mutant measurements to jump straight to hyperactive multi-mutants."
---

> In one sentence: nominate beneficial single mutations with protein language models, measure how they combine pairwise, then extrapolate to variants carrying up to seven mutations.

## The workflow

1. **Nominate single mutants**: an ensemble of protein language models pretrained across evolutionary protein data (or a deep mutational scan) proposes beneficial mutations.
2. **Measure pairs**: double mutants are characterised systematically to map how mutations interact.
3. **Extrapolate**: neural networks predict higher-order combinations, which are then synthesised directly.

The whole loop needs only about 200 experimental measurements, which the authors say compresses months of iteration into weeks. The team also built MULTI-assembly, a molecular biology method for physically constructing these complex multi-mutants.

## Key facts

| Item | Details |
|---|---|
| Developer | Arc Institute (Tran et al.) |
| Published | 19 February 2026, *Science* |
| Name | model-guided, universal, targeted installation of multi-mutants |
| Experimental scale | ~200 single- and double-mutant measurements |
| Scope | Enzymes, genome editors, therapeutic proteins |

## Reported results

Hyperactive variants with up to 7 mutations across three proteins:

| Protein | Improvement |
|---|---|
| APEX | Up to 256× over wild type; 4.8× beyond the already-optimised APEX2 |
| dCasRx (trans-splicing) | Up to 9.8× |
| Anti-CD122 antibody | 2.7× better binding (to 1.0 nM), 6.5× higher expression |

## An open dispute

The paper attributes the framework's performance to "epistasis-aware modeling". An April 2026 bioRxiv preprint disputes this, arguing that additive models — which by definition cannot represent epistasis — serve as a natural null baseline and perform comparably, so the evidence does not support the claim that the networks learned epistasis.

Worth being precise: the dispute is about the **mechanistic explanation** of the results, not about whether improved proteins were obtained experimentally.

## References

- [Arc Institute — MULTI-evolve](https://arcinstitute.org/news/multi-evolve)
- [Science paper](https://www.science.org/doi/10.1126/science.aea1820)
- [Critique preprint — Additive baselines furnish no evidence for epistasis learning by MULTI-evolve](https://www.biorxiv.org/content/10.64898/2026.04.23.719915v1)
