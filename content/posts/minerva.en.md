---
title: "Minerva: Mining Non-Coding Elements with a Genome Language Model"
date: 2026-12-04T23:47:00+04:00
draft: false
tags: ["Genomics", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["genome-interpretation"]
series_order: 4
description: "Rather than generating new sequence, it finds RNA structures and interactions in existing genomes that conventional annotation misses."
---

> In one sentence: not generation but discovery — using a genome language model to surface biology that is already there yet missed by conventional annotation.

## The problem it addresses

Bacterial genomes carry large numbers of non-coding elements such as ribozymes, riboswitches and CRISPR RNAs. Existing annotation is protein-centric and homology-driven, so non-coding regions are easily overlooked. Minerva skips alignment and predicts, directly from sequence, which positions interact with which.

## Key facts

| Item | Details |
|---|---|
| Developers | Stanford University and Arc Institute (Li, Brixi et al.) |
| Paper | *Coevolutionary mining of prokaryotic non-coding elements with a genome language model*, bioRxiv, September 2026 |
| Model size | A 650M-parameter bidirectional genome language model trained on bacterial DNA |
| Predicts | ncRNA base pairing, monomeric protein contacts, repetitive sequence motifs |
| Key techniques | Interaction heads and categorical Jacobian fingerprinting |
| Access | GitHub (`garykbrixi/minerva`), Hugging Face, PyPI (`minerva-dna`) |

The input format is unusual: coding regions are written as upper-case amino acids and intergenic regions as lower-case nucleotides in a single mixed sequence, with markers for strand.

## Reported results

- Fast, and alignment-free — the main improvement over earlier coevolution methods.
- Of the intergenic base pairs it predicts, 84.3% were previously unannotated.
- The authors report hundreds of candidate new RNAs and repetitive elements per genome.

## Caveats

- Training and validation centre on prokaryotes; extending to other groups needs separate adaptation.
- The preprint is not peer reviewed, and predicted "new elements" remain candidates until confirmed experimentally.

## References

- [Arc Institute tools page](https://arcinstitute.org/tools)
- [bioRxiv preprint](https://www.biorxiv.org/content/10.64898/2026.09.22.753630v1)
- [GitHub — garykbrixi/minerva](https://github.com/garykbrixi/minerva)
