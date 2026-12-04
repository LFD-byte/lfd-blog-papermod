---
title: "SynGenome: A Hundred-Billion-Base Library of AI-Generated Genomic Sequence"
date: 2026-12-04T23:48:00+04:00
draft: false
tags: ["Genomics", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["generative-design"]
series_order: 2
description: "Synthetic DNA produced by prompting Evo with 1.7 million real genes, organised by function, domain and species."
---

> In one sentence: not a model but a database — synthetic DNA generated in bulk with [Evo](../evo-2/), searchable by function.

## How it was made

In prokaryotic and phage genomes, functionally related genes often sit next to each other. So prompting Evo with a sequence encoding a function of interest tends to make it continue with functionally related genes — generation guided by meaning rather than by structure alone. Arc scaled this up, using 1.7 million real genes from UniProt as prompts.

## Key facts

| Item | Details |
|---|---|
| Developers | Arc Institute and Stanford University |
| Generating model | Evo 1.5 |
| Scale | Over 120 billion base pairs of synthetic DNA |
| Prompt source | About 1.7 million UniProt entries spanning 37,108 species, 72,492 protein domains and 8,914 functional terms |
| Organisation | Grouped by the function, domain and species of the prompt sequence; searchable by Gene Ontology terms and more |
| Related paper | *Semantic design of functional de novo genes from a genomic language model*, *Nature* |
| Access | [evodesign.org/syngenome](https://evodesign.org/syngenome/) |

Note: Arc's site headlines the figure as "100 billion base pairs" while the paper and database documentation say "over 120 billion". Both numbers come from official material.

## Caveats

- Everything in it is **model-generated** rather than found in nature; function needs experimental validation.
- The paper does report validated examples (type II toxin-antitoxin systems, anti-CRISPR proteins), but those are a small selected sample and say little about the quality of the library as a whole.

## Related

- [Evo 2](../evo-2/): the successor to the model that generated this library

## References

- [SynGenome database](https://evodesign.org/syngenome/)
- [Arc Institute tool page](https://arcinstitute.org/tools/syngenome)
- [Nature paper](https://www.nature.com/articles/s41586-025-09749-7)
