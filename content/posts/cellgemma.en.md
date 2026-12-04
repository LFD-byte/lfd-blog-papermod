---
title: "CellGemma: An Open Model for Predicting Cell Responses to Drugs and Genetic Perturbations"
date: 2026-12-04T23:04:00+04:00
draft: false
tags: ["CellGemma", "Virtual Cell", "Single-Cell", "Perturbation Prediction", "Gemma", "Google DeepMind"]
categories: ["Biology Foundation Models"]
series: ["Google Biology Models at a Glance"]
description: "An open-weight model built on Gemma 4 for virtual screening of drugs and gene targets: given a cell and a perturbation, predict the transcriptional response."
---

> In one sentence: an open "virtual cell" model — given a cell state and a perturbation (a drug, a cytokine or a genetic change), it predicts the cell's transcriptional response, so candidates can be screened before going to the bench.

## Key facts

| Item | Details |
|---|---|
| Developer | Google DeepMind |
| Released | 1 December 2026 |
| Base model | Gemma 4 E4B; about 8B total parameters, roughly one-sixth the size of its 27B predecessor |
| Input representation | RNA expression profiles written as "text": genes ordered by expression level, using nearly 20,000 dedicated gene tokens, combined with molecular-structure and protein-interaction information |
| Output | Predicted cellular response after perturbation |
| Training data | More than 564 million cell states |
| License | Apache 2.0, open weights |
| Access | Hugging Face, Google Colab, Google AI Studio |
| Hardware | Runs on a single workstation GPU |

The accompanying preprint is titled *Predicting Transcriptional Responses to Diverse Perturbations with CellGemma*.

## The showcase result

Working with the University of Pennsylvania, DeepMind ran more than one million virtual simulations across nearly 20,000 human genes and about 15,000 small molecules. The goal was to find drugs that raise GPNMB expression on the surface of thyroid cancer cells, so that previously resistant tumor cells become visible to GPNMB-targeting CAR T cells. The Penn team confirmed in cell lines that one candidate drug had this effect.

## Caveats

- This is an **in vitro proof of concept**. It is not evidence of safety or efficacy in patients; whether it holds in vivo without harming healthy tissue still needs research.
- The model is reported to beat the "population average" baseline on all 32 benchmarks. That is the standard baseline in perturbation prediction, but also a fairly low bar, so real value depends on performance in a specific task.
- The model is only a few days old and has no independent evaluation yet.

## References

- [Gemma site](https://deepmind.google/models/gemma/)
- [TechStartups coverage](https://techstartups.com/2026/12/01/google-deepmind-unveils-cellgemma-an-open-ai-model-that-predicts-how-human-cells-respond-to-treatments-to-accelerate-cancer-research/)
- [pharmaphorum coverage (syndicated)](https://ramaonhealthcare.com/google-lifts-the-lid-on-its-cellgemma-ai-model/)
