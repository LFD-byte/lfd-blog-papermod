---
title: "Proteins: Annotation and Engineering"
description: "Work out what a protein does, then set about changing it."
weight: 4
---

Two tasks at the protein level, best read in this order: **work out what a protein does, then set about changing it.**

- **BioReason-Pro** handles the first. More than 250 million protein sequences are known; fewer than 0.1% have experimentally confirmed functions. It returns not just a label but the reasoning — which domain sits at which residues, what it catalyses, and therefore which function follows. Interpretability here is not a bonus feature; it is what lets a researcher decide whether to trust the answer at all.
- **MULTI-evolve** handles the second. Protein language models nominate beneficial single mutations, pairwise combinations are measured, and the result extrapolates to variants carrying up to seven mutations — all from roughly 200 experimental measurements.

The second post is worth reading for another reason too: it records an open dispute. The paper attributes its performance to learning epistasis; a separate preprint argues that a simple additive model performs comparably, so the evidence does not support that explanation. The dispute is about the **mechanistic account of the results**, not about whether better proteins were obtained — and telling those two apart is exactly the habit worth practising when reading work like this.
