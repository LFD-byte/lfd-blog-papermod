---
title: "Evo 2: A DNA Foundation Model Spanning All Domains of Life"
date: 2026-12-04T23:46:00+04:00
draft: false
tags: ["Genomics", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["generative-design"]
series_order: 1
description: "Arc Institute's genomic foundation model: 40 billion parameters, a 1-million-token context, prediction and design across DNA, RNA and protein."
---

> In one sentence: a foundation model that treats DNA as a language, able both to predict the impact of variants and to generate new sequences, at single-nucleotide resolution.

## Key facts

| Item | Details |
|---|---|
| Developer | Arc Institute, with Stanford University and others |
| Publication | *Nature*, March 2026; the earlier Evo 1 appeared in *Science* in November 2024 |
| Parameters | 40 billion |
| Context length | 1 million bases (1 Mb) |
| Training data | Over 9 trillion nucleotides from eukaryotic and prokaryotic genomes |
| Resolution | Single nucleotide |
| Access | GitHub (`arcinstitute/evo2`), Hugging Face, and the web-based Evo Designer |

## What it does

Evo 2 handles DNA, RNA and protein within one sequence model, so the same model both predicts and generates:

- **Prediction**: given a sequence, score the likely impact of variants.
- **Generation**: given a stretch of DNA as a prompt, continue it with functionally related sequence — effectively autocomplete for the genome. This is how the [SynGenome](../syngenome/) database was produced.

Its compute and memory needs grow roughly linearly with context length, which is what makes the 1 Mb context practical.

## Caveats

- Outputs are sequence predictions; any design still needs experimental validation.
- The full 40B model is demanding to run. For a quick look, the web-based Evo Designer is easier.

## Related

- [SynGenome](../syngenome/): a database of synthetic genomic sequence generated with Evo
- [Minerva](../minerva/): the opposite direction — using a genome language model to mine interactions out of existing sequence

## References

- [Arc Institute — Evo 2 tool page](https://arcinstitute.org/tools/evo)
- [GitHub — arcinstitute/evo2](https://github.com/evo-design/evo/)
