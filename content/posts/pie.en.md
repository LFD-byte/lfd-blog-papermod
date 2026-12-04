---
title: "PIE: Predicting Only Which Genes Respond"
date: 2026-12-04T23:51:00+04:00
draft: false
tags: ["Single-Cell", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["Arc Institute Models at a Glance"]
description: "Simplifies the task to predicting the set and direction of differentially expressed genes, and leans on prior biological knowledge to generalise."
---

> In one sentence: instead of predicting a full expression profile, it predicts which genes respond and in which direction, using existing biological knowledge to make up for sparse data.

## The idea

Perturbation prediction is hard for two reasons: biological systems are under-represented in the data, and the signal that reproduces across experiments is sparse. PIE (Perturbation is Everything) addresses both:

1. **Prior knowledge**: it draws on curated resources — cell line records, gene annotations, compound entries.
2. **A simpler target**: supervision sits on population-level statistics, such as whether a gene is differentially expressed and in which direction. At limited data scale, that signal carries more information per example.

The aim is to predict in unseen cellular contexts, for unseen perturbations, or both.

## Key facts

| Item | Details |
|---|---|
| Developer | Arc Institute |
| Predicts | Which genes respond to a given perturbation |
| Generalisation setting | Unseen perturbation datasets, unseen contexts, unseen perturbations |
| Reported result | Up to 3.2× the AUPRC of the strongest competing method at identifying differentially expressed genes, and transfers across perturbation studies |
| Tool page | [arcinstitute.org/tools/pie](https://arcinstitute.org/tools/pie) |

## Caveats

- Arc's tool page lists no paper, date or repository, and I could not find a corresponding preprint, so this entry is thinner than the others in this series.
- The "3.2× AUPRC" figure is an official upper bound; performance on a specific task needs the underlying evaluation.
- It predicts **which genes respond**, not by how much. For full expression profiles, see [State](../state/) or [Stack](../stack/).

## References

- [Arc Institute tools page](https://arcinstitute.org/tools)
