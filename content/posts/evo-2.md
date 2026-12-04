---
title: "Evo 2：跨越所有生命域的 DNA 基础模型"
date: 2026-12-04T23:46:00+04:00
draft: false
tags: ["基因组学", "Arc Institute"]
categories: ["生物大模型"]
series: ["generative-design"]
series_order: 1
description: "Arc Institute 的基因组基础模型：400 亿参数、100 万 token 上下文，在 DNA、RNA、蛋白三个层面做预测和生成。"
---

> 一句话：一个把 DNA 当语言来学的基础模型，既能预测变异的影响，也能生成新的序列，分辨率到单个碱基。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Arc Institute（与斯坦福大学等合作） |
| 发表 | 2026 年 3 月，*Nature*；上一代 Evo 1 于 2024 年 11 月发表于 *Science* |
| 参数量 | 400 亿 |
| 上下文长度 | 100 万碱基（1 Mb） |
| 训练数据 | 超过 9 万亿碱基，来自真核与原核基因组 |
| 分辨率 | 单核苷酸 |
| 获取方式 | GitHub（`arcinstitute/evo2`）、Hugging Face，以及网页版 Evo Designer |

## 它能做什么

Evo 2 把 DNA、RNA 和蛋白放在同一个序列模型里处理，所以同一个模型既能做预测也能做生成：

- **预测**：给定一段序列，评估变异可能带来的影响。
- **生成**：给一段 DNA 作为提示词，让模型续写出功能相关的序列——相当于基因组的"自动补全"。这正是 [SynGenome](../syngenome/) 数据库的由来。

它的计算和显存开销随上下文长度大致呈线性增长，这是能把上下文做到 1 Mb 的关键。

## 需要注意

- 模型的输出是序列预测，任何设计结果都需要实验验证。
- 400 亿参数的完整模型对硬件要求不低；只是想试一试的话，网页版 Evo Designer 更方便。

## 相关

- [SynGenome](../syngenome/)：用 Evo 生成的合成基因组序列数据库
- [Minerva](../minerva/)：另一个方向——用基因组语言模型去"挖掘"已有序列里的相互作用

## 参考

- [Arc Institute：Evo 2 工具页](https://arcinstitute.org/tools/evo)
- [GitHub：arcinstitute/evo2](https://github.com/evo-design/evo/)
