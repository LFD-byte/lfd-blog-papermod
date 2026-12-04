---
title: "MedGemma 2：面向医疗智能体的开放模型"
date: 2026-12-04T23:05:00+04:00
draft: false
tags: ["MedGemma", "医疗 AI", "智能体", "Gemma", "Google Research"]
categories: ["生物大模型"]
series: ["Google 生物大模型速览"]
description: "基于 Gemma 4 的开放医疗模型，重点从医学问答转向工具调用：查病历、算临床评分、引用文献。"
---

> 一句话：Google Research 的开放医疗模型第二代，重点不再是"回答医学问题"，而是能调用工具完成多步临床工作流。它偏临床应用，不是基础生物学模型。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Google Research |
| 发布时间 | 2026 年 12 月 3 日 |
| 底座 | Gemma 4 |
| 两个规格 | 26B MoE（每个 token 激活约 4B 参数，服务器端）；E4B（端侧） |
| 输入 | 文本与 FHIR 病历、2D 医学影像、临床语音（E4B 原生支持，或经 MedASR） |
| 输出 | 文本 |
| 获取方式 | Hugging Face（`google/medgemma-2-26b-a4b-it`、`google/medgemma-2-e4b-it`）、Google Cloud Model Garden；支持 Transformers、vLLM、Ollama、llama.cpp、MLX 等 |
| 使用条款 | HAI-DEF 使用条款（不是 Apache 2.0） |

## 相比第一代多了什么

- **原生工具调用**，支持多轮、带工具的工作流。
- 生成 **SQL 和 FHIR 查询**来检索电子病历。
- 写 **Python 代码**在沙箱里计算临床评分和公式。
- **基于给定资料作答并标注引用**的段落。

## 硬件要求（官方给出）

| 规格 | 内存占用 | 运行环境 |
|---|---|---|
| 26B MoE（16-bit） | 约 58 GB | 单块 80 GB 以上 GPU |
| E4B（16-bit） | 约 18 GB | 单块 24 GB GPU |
| E4B（4/8-bit 混合精度） | 约 4–5 GB | 手机、平板、桌面设备，可离线 |

## 官方基准（相对 Gemma 4 的提升）

| 基准 | 26B MoE | E4B |
|---|---|---|
| MedAgentBench | +6% | +9% |
| AgentEHR（F1） | +31% | 2.5 倍以上 |
| MedCalc-Bench-Verified | +10% | +56% |
| 内部临床问答（带引用） | +5% | +11% |

## 需要注意

- 官方明确：不用于直接指导临床诊断、患者管理或治疗决策，也不用于精神和行为健康场景。
- 它是给开发者的**基础模型**，落地前需要开发者自行验证、适配和修改。
- 基准只说明基线能力，不能证明任何医疗用途的安全性。

## 参考

- [Google Research 博客：Introducing MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [Google 博客：MedGemma 2](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)
- [SiliconANGLE 报道](https://siliconangle.com/2026/12/04/google-unveils-medgemma-2-to-power-ai-agents-in-healthcare/)
