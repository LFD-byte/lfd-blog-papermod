---
title: "AlphaGenome Atlas: Precomputed Predictions for 9 Billion Single-Base Variants"
date: 2026-12-04T23:02:00+04:00
draft: false
tags: ["AlphaGenome", "Genomics", "Variant Effect Prediction", "Database", "Google DeepMind"]
categories: ["Biology Foundation Models"]
series: ["Google Biology Models at a Glance"]
description: "Not a new model but a database: every possible single-base substitution in the human genome, scored in advance with AlphaGenome."
---

> In one sentence: not a new model, but a queryable database holding [AlphaGenome](../alphagenome/) predictions for every possible single-base substitution in the human genome.

## Why 9 billion

The human genome has roughly 3 billion bases, and each position can change to one of three other bases, giving about 9 billion single-nucleotide variants (SNVs). Running the model or an experiment for each one is impractical, so DeepMind computed them all up front.

## Key facts

| Item | Details |
|---|---|
| Developer | Google DeepMind |
| Released | 8 September 2026 |
| Scale | About 9 billion SNVs; roughly 1 PB of data |
| Contents | Thousands of molecular-effect predictions per variant, spanning hundreds of human and mouse cell types and tissues |
| Access | Web portal (free for non-commercial research, no coding needed); also available through the AlphaGenome API |

## Two components worth knowing

- **AVI score (AlphaGenome Variant Impact)**: combines AlphaGenome, AlphaMissense and other features into a single impact score, so coding and non-coding variants can be ranked on one scale. The score also breaks down into interpretable components that point to the molecular mechanism affected.
- **Sequence motif catalogue**: built with the Stowers Institute, it lists more than 2,500 recurrent DNA sequence motifs mapped across the genome.

## What it is good for

- Quickly ranking GWAS loci or rare-disease candidate variants before deciding which to test experimentally.
- Looking up ready-made results without deploying or calling the model yourself.

## Caveats

- Everything in it is a **model prediction** and inherits AlphaGenome's limitations; experimental or independent evidence is still needed before drawing conclusions.
- It is computed on the reference genome and covers single-base substitutions only — no indels or structural variants.

## References

- [DeepMind blog — AlphaGenome Atlas](https://deepmind.google/blog/alphagenome-atlas-a-predictive-map-of-every-possible-dna-letter-change-in-the-human-genome/)
- [Google blog — AlphaGenome Atlas: a high-resolution map of human DNA](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/alphagenome-atlas/)
- [IEEE Spectrum coverage](https://spectrum.ieee.org/alphagenome-atlas)
- [AlphaGenome project page](https://deepmind.google/science/alphagenome/)
