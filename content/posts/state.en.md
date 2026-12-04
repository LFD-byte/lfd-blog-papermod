---
title: "State: Arc's First Virtual Cell Model"
date: 2026-12-04T23:49:00+04:00
draft: false
tags: ["Single-Cell", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["Arc Institute Models at a Glance"]
description: "Given a starting transcriptome and a perturbation, predict the resulting shifts in RNA expression. Trained on 270 million cells."
---

> In one sentence: feed it a cell's starting transcriptome plus a perturbation — a drug, a cytokine, a genetic edit — and it predicts the resulting shift in RNA expression.

## Key facts

| Item | Details |
|---|---|
| Developer | Arc Institute, with UC Berkeley, Stanford and others |
| Released | 23 June 2025; paper in *Cell*, 2026 (Adduri et al.) |
| Training data | Nearly 170 million cells of observational data; over 100 million cells of perturbational data across 70 cell lines |
| Data sources | Tahoe-100M, Parse-PBMC, Replogle-Nadig, and the Arc Virtual Cell Atlas |
| License | Free for non-commercial use |

## Two modules

- **State Embedding (SE)**: an optional module that maps transcriptome data into a vector space that is easier to work with and less sensitive to technical noise.
- **State Transition (ST)**: a bidirectional transformer that predicts how cells move within that space in response to a perturbation.

Architecturally, the model operates on **sets of cells** rather than single cells, which lets it capture both population-level and cell-level effects.

## Reported results

On Tahoe-100M:

- About 50% better than existing models at distinguishing perturbation effects.
- Roughly twice the accuracy at identifying genuinely differentially expressed genes.
- Arc describes it as the first model in this area to consistently beat simple linear baselines — a claim that also says something about how many earlier models did not.

## Limitations Arc states

- It currently models only single-cell RNA sequencing data.
- Observational sequencing data alone cannot establish causal relationships, so Arc is generating perturbation data at scale to compensate.
- Arc positions State as "a first step", still short of experimental precision.

## Related

- [Stack](../stack/): a complementary model for observational data that needs no fine-tuning
- [PIE](../pie/): a different angle — predicting only which genes respond

In the Stack announcement Arc noted that State 2, then in development, would build on both models.

## References

- [Arc Institute — virtual cell model State](https://arcinstitute.org/news/virtual-cell-model-state)
- [Arc tools page](https://arcinstitute.org/tools)
