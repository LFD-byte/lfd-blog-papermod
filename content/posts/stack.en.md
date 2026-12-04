---
title: "Stack: Cells as Prompts, No Fine-Tuning Required"
date: 2026-12-04T23:50:00+04:00
draft: false
tags: ["Single-Cell", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["Arc Institute Models at a Glance"]
description: "A single-cell foundation model that uses one set of cells as a prompt to simulate cell state under new conditions at inference time."
---

> In one sentence: much as a text prompt steers a language model, a set of cells steers Stack, letting it simulate cell state under a new condition at inference time.

## The problem it addresses

Predicting how cells behave under a new condition — a disease, a drug — has usually meant retraining or fine-tuning for each new context. Stack moves that step to inference time.

## Key facts

| Item | Details |
|---|---|
| Developer | Arc Institute |
| Released | 9 January 2026 |
| Architecture | A tabular transformer treating single-cell data as a cells-by-genes table, plus trainable gene module tokens |
| Pretraining data | 149 million cells from scBaseCount |
| Post-training data | 55 million cells from CellxGene and Parse PBMC |
| Access | Open source: bioRxiv preprint, GitHub, and Perturb Sapiens on Hugging Face |

Treating the data as a table lets the model capture gene-gene relationships within cells as well as patterns across cells; the gene module tokens represent groups of genes, which helps both interpretability and training efficiency.

## Perturb Sapiens

A product of applying Stack: starting from Tabula Sapiens, the model observed immune cell responses to each perturbation and extrapolated across cell types and tissues, yielding roughly 20,000 predicted cell-type-by-tissue-by-perturbation combinations. The authors validated a subset of epithelial cytokine predictions experimentally and state plainly that the predictions are less accurate than real experiments, but useful for exploration where experiments are not feasible.

## Reported results

On the cell-eval perturbation prediction benchmark and on standard disease classification and cell type integration tasks, Stack outperformed other foundation models as well as methods trained from scratch on each dataset, including scVI and PCA. The authors take this as evidence that zero-shot foundation models can compete with specialised approaches.

## How it divides work with State

- **Stack** is for observational data — patient samples, diseased tissue — and needs no perturbation data for each condition. It is for generating hypotheses across many contexts.
- **[State](../state/)** is for settings with large-scale perturbation data, predicting effects of new drugs, doses and combinations. It is for expanding on results after perturbation experiments.

Arc says State 2, in development, will build on both.

## Caveats

- Currently a preprint, not peer reviewed.
- The page does not name a license; check the GitHub repository.

## References

- [Arc Institute — Stack](https://arcinstitute.org/news/foundation-model-stack)
