---
title: "AlphaGenome 2: Variant Effect Prediction at Cell-Type Resolution"
date: 2026-12-04T23:03:00+04:00
draft: false
tags: ["AlphaGenome", "Genomics", "Single-Cell", "Variant Effect Prediction", "Google DeepMind"]
categories: ["Biology Foundation Models"]
series: ["Google Biology Models at a Glance"]
description: "The successor to AlphaGenome: a conditional model that predicts the regulatory effects of DNA sequences and variants for a chosen cell type or state."
---

> In one sentence: building on [AlphaGenome](../alphagenome/), it moves from tissue-level averages to specific cell types and cell states, linking single-cell biology with human genetics.

## The core change from the first generation

The original model predicted outputs for many tissues and cell lines in parallel, which spread its capacity thin. AlphaGenome 2 is a **conditional model**: it predicts for one specified biological condition at a time (a tissue, cell type or state), and that condition is used at every stage of the network.

## Key facts

| Item | Details |
|---|---|
| Developer | Google DeepMind |
| Released | 11 November 2026 (bioRxiv preprint posted the same day) |
| Input | 1 million bases of DNA plus one target condition |
| Source of conditions | A reference catalogue, or the user's own single-cell data passed through a "cell encoder" |
| Output | Gene expression, histone modifications, chromatin accessibility, and newly added DNA methylation |
| Training data | Bulk and single-cell data from human and mouse; more than 100 million cell profiles across 68 tissues |
| Access | AlphaGenome API (non-commercial research) with Colab tutorials; commercial use via a Google Cloud private preview |

The official blog post does not say whether weights are released for this generation.

## Reported results

- It identifies nearly twice as many variants that change gene expression in cells as the previous state-of-the-art model.
- On the TenK10K dataset (28 immune cell types), it pinpointed causal variants in 30% of cases versus 16% for the comparison, and got the direction of the gene effect right in 43% versus 23%.
- It generalizes to new single-cell data without retraining; a few dozen cells are enough to define a condition.
- It can impute modalities: given one measurement (for example single-cell expression), it predicts unmeasured readouts (for example chromatin accessibility).
- Precomputed predictions for GWAS variants across hundreds of cell and tissue conditions are available.

## Caveats

- A 30% causal-variant recall also means most variants are still missed.
- These numbers come from the official blog and preprint, have not been peer reviewed, and I found no independent evaluation.
- For research use only; not validated for clinical or diagnostic use.

## References

- [DeepMind blog — AlphaGenome 2](https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/)
- [bioRxiv preprint](https://www.biorxiv.org/content/10.64898/2026.11.11.765857)
- [AlphaGenome API docs](https://www.alphagenomedocs.com/)
