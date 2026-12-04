---
title: "AlphaGenome: A DNA Sequence Model for the Non-Coding Genome"
date: 2026-12-04T23:01:00+04:00
draft: false
tags: ["AlphaGenome", "Genomics", "Variant Effect Prediction", "Google DeepMind"]
categories: ["Biology Foundation Models"]
series: ["Google Biology Models at a Glance"]
description: "Google DeepMind's sequence-to-function model: 1 Mb of DNA in, thousands of regulatory signals out."
---

> In one sentence: give it up to one million bases of DNA and it predicts the regulatory activity of that sequence across tissues and cell lines, which in turn lets it score variants.

## The problem it addresses

Only about 2% of the human genome codes for proteins. The remaining ~98% is non-coding and controls when, where and how strongly genes are expressed. Many disease-associated variants fall in these regions, and their effects are hard to test one by one in the lab. AlphaGenome aims to predict regulatory function directly from sequence.

## Key facts

| Item | Details |
|---|---|
| Developer | Google DeepMind |
| Timeline | API preview in June 2025; paper published in *Nature* on 28 January 2026, with code and weights released the same day |
| Input | DNA sequence of up to 1 million bases (1 Mb) |
| Output | Thousands of prediction tracks across 11 modalities: gene expression, splicing, chromatin accessibility, histone marks, transcription factor binding, 3D contacts and more |
| Training data | Functional genomics data from human and mouse |
| Access | AlphaGenome API (non-commercial research), plus open-source model code and weights |

## How it scores variants

Run the model on the reference sequence and on the sequence carrying the variant, then compare the two predictions. The difference is the predicted effect of the variant on each molecular readout. The paper reports that it outperformed prior leading models on 25 of 26 variant effect prediction benchmarks.

## Caveats

- Trained on human and mouse data only; performance on other species has not been tested.
- Predictions are **tissue- and cell-line-level** averages with limited cell-type resolution — the gap that [AlphaGenome 2](../alphagenome-2/) sets out to close.
- Outputs are model predictions, not measurements, and are for research use only.

## Related

- [AlphaGenome Atlas](../alphagenome-atlas/): a database of precomputed predictions for every single-base variant in the genome
- [AlphaGenome 2](../alphagenome-2/): the next-generation model with cell-type resolution

## References

- [DeepMind blog — AlphaGenome: AI for better understanding the genome](https://deepmind.google/blog/alphagenome-ai-for-better-understanding-the-genome/)
- [SiliconANGLE — Google DeepMind open-sources AlphaGenome](https://siliconangle.com/2026/01/28/google-deepmind-open-sources-alphagenome-medical-research-model/)
- [Xinhua — AlphaGenome on the cover of Nature (in Chinese)](https://www.news.cn/tech/20260130/912bf1f194ea4d5c8b8961a5513e73ae/c.html)
