---
title: "Virtual Cells and Perturbation Prediction"
description: "Give a cell a perturbation — what happens? Four models, four different bets."
weight: 2
---

Give a cell a perturbation — a drug, a genetic edit, a cytokine — and what happens? All four models answer that question, but they place very different bets, and reading them side by side is worth more than any one of them alone.

- **State** bets on data: trained on nearly 270 million cells, it needs perturbation data at scale and in exchange predicts effects accurately where that data exists.
- **Stack** takes another route: a set of cells acts as a prompt, so the model adapts to new conditions at inference time without retraining per context. The cost, as its authors say plainly, is accuracy below real experiments.
- **PIE** simplifies the task outright: not a full expression profile, just which genes respond and in which direction. Where data is sparse, that signal carries more information per example.
- **CellGemma** comes from a different institution and takes the small open-weight route — it runs on a single workstation GPU, and already has one in vitro proof of concept behind it.

Three of these are from Arc and one from Google, but they face the same problem. Setting the institutions aside makes the real disagreements easier to see: pile up perturbation data or rely on generalisation; predict comprehensively or predict precisely.

Read all four with the same question in mind: **how far is the model's answer from the measured one?** Each post records the baselines the developers reported and the limitations they acknowledged.
