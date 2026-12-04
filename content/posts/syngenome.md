---
title: "SynGenome：千亿碱基的 AI 生成基因组序列库"
date: 2026-12-04T23:48:00+04:00
draft: false
tags: ["基因组学", "Arc Institute"]
categories: ["生物大模型"]
series: ["generative-design"]
series_order: 2
description: "用 Evo 把 170 万条真实基因当提示词续写出来的合成 DNA 数据库，按功能、结构域和物种组织。"
---

> 一句话：它不是模型，而是用 [Evo](../evo-2/) 批量生成的合成 DNA 数据库，可以按功能检索。

## 怎么来的

在原核生物和噬菌体的基因组里，功能相关的基因常常紧挨着排列。于是用一段编码某种功能的序列作为提示词，Evo 续写出的往往就是功能相关的基因——相当于"按语义生成"。Arc 把这个过程放大：用 170 万条来自 UniProt 的真实基因当提示词，让模型逐一续写。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Arc Institute 与斯坦福大学 |
| 生成模型 | Evo 1.5 |
| 规模 | 超过 1,200 亿碱基对的合成 DNA |
| 提示词来源 | 约 170 万条 UniProt 条目，涵盖 37,108 个物种、72,492 个蛋白结构域、8,914 个功能词条 |
| 组织方式 | 按提示序列的功能、结构域和物种归类，可按 Gene Ontology 等检索 |
| 相关论文 | *Semantic design of functional de novo genes from a genomic language model*，*Nature* |
| 访问 | [evodesign.org/syngenome](https://evodesign.org/syngenome/) |

注：Arc 官网的标题写的是"1,000 亿碱基对"，论文和数据库说明里写的是"超过 1,200 亿"，两个数字都来自官方材料。

## 需要注意

- 库里全部是**模型生成的序列**，不是自然界中存在的序列，功能需要实验验证。
- 论文中确有实验验证的例子（如 II 型毒素-抗毒素系统、anti-CRISPR 蛋白），但那是从库中挑选的少量样本，不代表整库的质量。

## 相关

- [Evo 2](../evo-2/)：生成这个库的模型的下一代

## 参考

- [SynGenome 数据库](https://evodesign.org/syngenome/)
- [Arc Institute 工具页](https://arcinstitute.org/tools/syngenome)
- [Nature 论文](https://www.nature.com/articles/s41586-025-09749-7)
