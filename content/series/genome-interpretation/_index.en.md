---
title: "Reading the Genome"
description: "Predicting what a stretch of DNA does: regulatory function, variant effects, and non-coding elements that annotation misses."
weight: 1
---

These models all answer the same question: **what is this stretch of DNA doing?**

About 98% of the human genome does not code for protein, yet it governs when, where and how strongly genes are expressed. Many disease-associated variants sit in those regions, and testing them one at a time is prohibitively expensive — hence models that predict function directly from sequence.

The first three posts are one continuous line. AlphaGenome established prediction from sequence to regulatory signal; Atlas precomputed its predictions for all nine billion genomic variants into a queryable database; AlphaGenome 2 sharpened the resolution from tissue averages down to specific cell types. Read in order, each step visibly addresses what the previous one left open.

The fourth takes a different turn. Minerva does not predict variant effects — it uses the same class of model to find non-coding elements that conventional annotation misses. Still reading, but reading for structure and interaction. It makes a useful point: these models can do more than score what a change would do; they can also surface what was there all along.

One shared limitation worth carrying through: every output here is a prediction, not a measurement. Each post notes which claims have experimental support and which do not.
