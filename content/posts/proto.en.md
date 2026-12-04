---
title: "Proto: A High-Level Programming Language for Generative Biology"
date: 2026-12-04T23:52:00+04:00
draft: false
tags: ["Biological Design", "Arc Institute"]
categories: ["Biology Foundation Models"]
series: ["generative-design"]
series_order: 3
description: "Not a new model but a framework that composes existing biological AI models into design programs across DNA, RNA and protein."
---

> In one sentence: not a foundation model but an orchestration layer — a small set of abstract primitives that compose existing generative and predictive models into a design program.

## The problem it addresses

Generative biology tools are highly specialised: protein design mostly targets single molecules, generative genomics is constrained by natural genetic architecture, and the pieces are hard to extend or compose. Proto defines modularity at a functional or semantic level rather than at the sequence level, relying on generative models to produce sequences that satisfy the stated constraints.

## Key facts

| Item | Details |
|---|---|
| Developers | Stanford University and Arc Institute (Merchant, Guo, Viggiano et al., Brian Hie's group) |
| Paper | *A high-level programming language for generative biology with Proto*, bioRxiv, 2026 |
| Modalities | DNA, RNA, proteins, ligands and their interactions |
| Interfaces | Python library for local runs, a hosted cloud API, a drag-and-drop web interface, and an agent-facing framework |
| License | MIT, open source |
| Code | `evo-design/proto-language`, `evo-design/proto-tools` |

Underneath, `proto-tools` wraps structure predictors, protein language models, inverse folding, sequence and structure aligners, gene annotation and more — each in its own isolated environment, all behind one Python interface, and also exposable to coding agents as an MCP server.

## A deliberate design choice

Proto was built so that both human scientists and AI agents could use it fluently: an agent can turn natural-language instructions into a Proto program for the framework to execute.

## Experimental validation

The paper used Proto to design alternatively spliced introns, validated in human cell lines. The authors also note that several other design workflows and larger agentic examples were computational demonstrations only, with no experimental data.

## Caveats

- The preprint is not peer reviewed; performance claims are the authors' reported results.
- Agent-generated code is a design specification, not experimental evidence.

## References

- [Arc Institute — Proto](https://arcinstitute.org/news/proto)
- [Tool page](https://arcinstitute.org/tools/proto)
- [GitHub — proto-language](https://github.com/evo-design/proto-language)
