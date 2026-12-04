---
title: "MedGemma 2: An Open Model for Healthcare Agents"
date: 2026-12-04T23:05:00+04:00
draft: false
tags: ["MedGemma", "Health AI", "Agents", "Gemma", "Google Research"]
categories: ["Biology Foundation Models"]
series: ["Google Biology Models at a Glance"]
description: "An open health model built on Gemma 4 that shifts from medical Q&A to tool use: querying records, computing clinical scores, citing literature."
---

> In one sentence: the second generation of Google Research's open health model. The focus is no longer answering medical questions but calling tools to carry out multi-step clinical workflows. It is a clinical-application model, not a basic-biology one.

## Key facts

| Item | Details |
|---|---|
| Developer | Google Research |
| Released | 3 December 2026 |
| Base model | Gemma 4 |
| Two sizes | 26B MoE (about 4B parameters active per token, for servers); E4B (for edge devices) |
| Input | Text and FHIR records, 2D medical imaging, clinical audio (native in E4B, or via MedASR) |
| Output | Text |
| Access | Hugging Face (`google/medgemma-2-26b-a4b-it`, `google/medgemma-2-e4b-it`), Google Cloud Model Garden; works with Transformers, vLLM, Ollama, llama.cpp, MLX and others |
| Terms | HAI-DEF terms of use (not Apache 2.0) |

## What is new compared with the first generation

- **Native tool calling** for multi-turn, tool-enabled workflows.
- Generates **SQL and FHIR queries** to retrieve electronic health records.
- Writes **Python code**, run in a sandbox, to compute clinical scores and formulas.
- **Grounds answers in supplied references and cites** the passages used.

## Hardware requirements (as stated by Google)

| Configuration | Memory | Where it runs |
|---|---|---|
| 26B MoE (16-bit) | about 58 GB | a single 80 GB+ GPU |
| E4B (16-bit) | about 18 GB | a single 24 GB GPU |
| E4B (4/8-bit mixed precision) | about 4–5 GB | phones, tablets and desktops, offline |

## Reported benchmarks (improvement over Gemma 4)

| Benchmark | 26B MoE | E4B |
|---|---|---|
| MedAgentBench | +6% | +9% |
| AgentEHR (F1) | +31% | over 2.5× |
| MedCalc-Bench-Verified | +10% | +56% |
| Internal grounded clinical Q&A | +5% | +11% |

## Caveats

- Google states it is not intended to directly inform clinical diagnosis, patient management or treatment decisions, nor for mental or behavioral health applications.
- It is a **foundation model for developers**, who must validate, adapt and modify it before deployment.
- The benchmarks show baseline capability and do not establish safety for any medical use.

## References

- [Google Research blog — Introducing MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [Google blog — MedGemma 2](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)
- [SiliconANGLE coverage](https://siliconangle.com/2026/12/04/google-unveils-medgemma-2-to-power-ai-agents-in-healthcare/)
