---
title: "BioReason-Pro: Protein Function Prediction That Shows Its Working"
date: 2026-12-04T23:54:00+04:00
draft: false
tags: ["Proteins", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["Arc Institute Models at a Glance"]
description: "Attaches ESM3 protein embeddings to a language model to predict protein function and lay out the reasoning step by step."
---

> In one sentence: rather than returning a label, it writes out the reasoning a colleague would — which domain sits at which residues, what it catalyses, and therefore which function follows.

## Background

More than 250 million protein sequences are known, but fewer than 0.1% have experimentally confirmed functions. When automated annotation returns only a label, it is hard for a researcher to judge whether to trust it.

## Key facts

| Item | Details |
|---|---|
| Developers | Arc Institute and Vector Institute (Fallahpour et al.) |
| Paper | *BioReason-Pro: Advancing Protein Function Prediction with Multimodal Biological Reasoning*, bioRxiv, March 2026 |
| Architecture | ESM3 protein embeddings + a GO graph encoder + a Qwen3-4B language model |
| Biological context used | InterPro domains with residue ranges, UniProt description, organism, subcellular localisation, STRING interaction partners |
| Training | Supervised fine-tuning on synthetic reasoning traces for over 130K proteins, then reinforcement learning against proteins with experimental annotations |
| Built on | GO-GPT, a model that predicts Gene Ontology terms |
| Code and weights | GitHub, Hugging Face (`wanglab/bioreason-pro-sft`) |

## Reported results

- 73.6% Fmax on GO term prediction.
- An LLM-judge score of 8/10 on functional summaries.
- In 79% of evaluated cases, human protein experts preferred BioReason-Pro's annotations over the existing UniProt ones.
- One concrete example: for eEFSec, the model identified SECIS-binding protein 2 as the obligate functional partner from sequence alone, with per-residue attention concentrated on the RIFT domain surface that matches the experimentally resolved binding interface.

## Caveats

- The preprint is not peer reviewed.
- The reasoning traces used for supervised fine-tuning were synthesised by GPT-5 rather than written by human experts — worth keeping in mind when assessing "reasoning quality".
- "Experts preferred it in 79% of cases" is a preference judgement, not an accuracy figure.

## References

- [Arc Institute — BioReason-Pro](https://arcinstitute.org/news/bioreason-pro)
- [bioRxiv preprint](https://www.biorxiv.org/content/10.64898/2026.03.19.712954v1)
- [Hugging Face model](https://huggingface.co/wanglab/bioreason-pro-sft)
