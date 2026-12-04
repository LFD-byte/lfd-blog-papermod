---
title: "BioReason-Pro：会解释推理过程的蛋白功能预测模型"
date: 2026-12-04T23:54:00+04:00
draft: false
tags: ["蛋白质", "Arc Institute"]
categories: ["生物大模型"]
series: ["proteins"]
series_order: 1
description: "把 ESM3 的蛋白嵌入接到语言模型上，预测蛋白功能的同时给出一步步的推理过程。"
---

> 一句话：预测蛋白功能时不只给标签，而是像同行一样写出推理过程：这个结构域在哪段残基、它催化什么、因此该归到哪个功能。

## 背景

已知的蛋白序列超过 2.5 亿条，但功能得到实验确认的不足 0.1%。自动注释的结果如果只是一个标签，研究者很难判断可不可信。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Arc Institute 与 Vector Institute（Fallahpour 等） |
| 论文 | *BioReason-Pro: Advancing Protein Function Prediction with Multimodal Biological Reasoning*，bioRxiv，2026 年 3 月 |
| 架构 | ESM3 蛋白嵌入 + GO 图编码器 + Qwen3-4B 语言模型 |
| 输入的生物学背景 | InterPro 结构域及残基范围、UniProt 描述、物种、亚细胞定位、STRING 互作伙伴 |
| 训练方式 | 先在 13 万多个蛋白的合成推理轨迹上做监督微调，再用强化学习针对有实验注释的蛋白优化 |
| 基础组件 | 建立在 GO-GPT 之上——一个预测 Gene Ontology 条目的模型 |
| 代码与权重 | GitHub、Hugging Face（`wanglab/bioreason-pro-sft`） |

## 报告的结果

- GO 条目预测的 Fmax 为 73.6%。
- 功能摘要由大模型评分，得 8/10。
- 在 79% 的评测案例中，人类蛋白专家更偏好 BioReason-Pro 的注释，而非 UniProt 的既有注释。
- 一个具体例子：对 eEFSec，模型仅凭序列就指出 SECIS 结合蛋白 2 是其必需的功能伙伴，且逐残基的注意力集中在 RIFT 结构域表面——与冷冻电镜解析出的结合界面吻合。

## 需要注意

- 预印本尚未经同行评审。
- 监督微调用的推理轨迹是由 GPT-5 合成的，不是人类专家撰写的，这一点在评估"推理质量"时值得留意。
- "专家在 79% 的案例中更偏好"是偏好性评价，不等于准确率。

## 参考

- [Arc Institute：BioReason-Pro](https://arcinstitute.org/news/bioreason-pro)
- [bioRxiv 预印本](https://www.biorxiv.org/content/10.64898/2026.03.19.712954v1)
- [Hugging Face 模型](https://huggingface.co/wanglab/bioreason-pro-sft)
