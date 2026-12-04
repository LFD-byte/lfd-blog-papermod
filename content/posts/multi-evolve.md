---
title: "MULTI-evolve：用约 200 个实验数据点做蛋白定向进化"
date: 2026-12-04T23:53:00+04:00
draft: false
tags: ["蛋白质", "Arc Institute"]
categories: ["生物大模型"]
series: ["proteins"]
series_order: 2
description: "结合蛋白语言模型与少量单突变、双突变的实验测量，直接跳到含多个突变的高活性变体。"
---

> 一句话：先用蛋白语言模型挑出有益的单点突变，再实测它们两两组合的效果，然后外推到含多达七个突变的变体。

## 流程

1. **提名单突变**：用在进化尺度蛋白数据上预训练的蛋白语言模型集成（或深度突变扫描）找出候选的有益突变。
2. **测量两两组合**：系统性地测量双突变体，刻画突变之间的相互关系。
3. **外推**：用神经网络预测更高阶的组合，直接合成多突变体。

整个过程只需约 200 个实验测量点，作者称可以把过去需要数月的迭代压缩到数周。团队还配套开发了 MULTI-assembly，用于在分子层面构建这些复杂多突变体。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Arc Institute（Tran 等） |
| 发表 | 2026 年 2 月 19 日，*Science* |
| 名称含义 | model-guided, universal, targeted installation of multi-mutants |
| 实验规模 | 约 200 个单突变与双突变测量 |
| 适用范围 | 酶、基因编辑器、治疗性蛋白 |

## 报告的结果

在三个蛋白上得到了含多达 7 个突变的高活性变体：

| 蛋白 | 改进幅度 |
|---|---|
| APEX | 相比野生型最高 256 倍；相比已优化的 APEX2 还高 4.8 倍 |
| dCasRx（反式剪接） | 最高 9.8 倍 |
| 抗 CD122 抗体 | 结合力提升 2.7 倍（至 1.0 nM），表达量提升 6.5 倍 |

## 一处学术争议

论文把性能归因于"学到了上位效应（epistasis）"。2026 年 4 月的一篇 bioRxiv 预印本提出异议，认为加性模型（按定义无法表示上位效应）作为空白基线就能达到相当的表现，因此现有证据不足以支持"模型学到了上位效应"这一说法。

需要说明的是，这个争议针对的是**对结果的机制解释**，而不是否认实验上确实得到了改进的蛋白。

## 参考

- [Arc Institute：MULTI-evolve](https://arcinstitute.org/news/multi-evolve)
- [Science 论文](https://www.science.org/doi/10.1126/science.aea1820)
- [质疑性预印本：Additive baselines furnish no evidence for epistasis learning by MULTI-evolve](https://www.biorxiv.org/content/10.64898/2026.04.23.719915v1)
