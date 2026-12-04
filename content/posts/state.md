---
title: "State：Arc 的第一代虚拟细胞模型"
date: 2026-12-04T23:49:00+04:00
draft: false
tags: ["单细胞", "Arc Institute"]
categories: ["生物大模型"]
series: ["virtual-cells"]
series_order: 1
description: "给定起始转录组和一种扰动，预测 RNA 表达的变化；在 2.7 亿个细胞上训练。"
---

> 一句话：输入一个细胞的起始转录组加一种扰动（药物、细胞因子或基因编辑），输出扰动后 RNA 表达的变化。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Arc Institute（与 UC Berkeley、斯坦福等合作） |
| 发布 | 2025 年 6 月 23 日；论文 2026 年发表于 *Cell*（Adduri 等） |
| 训练数据 | 观察性数据近 1.7 亿个细胞；扰动数据超过 1 亿个细胞，覆盖 70 个细胞系 |
| 数据来源 | Tahoe-100M、Parse-PBMC、Replogle-Nadig 等，以及 Arc Virtual Cell Atlas |
| 许可 | 免费供非商业使用 |

## 两个模块

- **State Embedding（SE）**：可选模块，把转录组映射到一个更易处理、对技术噪声不那么敏感的向量空间。
- **State Transition（ST）**：双向 Transformer，预测细胞在这个空间里因扰动而发生的位移。

架构上的一个特点是模型作用于**一组细胞**而非单个细胞，因此能同时刻画群体层面和细胞层面的扰动效应。

## 官方报告的结果

在 Tahoe-100M 上：

- 区分不同扰动效应的能力比现有模型高约 50%。
- 识别真正差异表达基因的准确率约为现有模型的两倍。
- Arc 称它是该领域第一个能稳定超过简单线性基线的模型——这句话本身也说明，此前不少模型连线性基线都没能稳定超过。

## 官方列出的局限

- 目前只建模单细胞 RNA 测序数据。
- 仅靠观察性测序数据不足以推断因果关系，所以 Arc 在同步大规模生成扰动数据。
- Arc 自己把 State 定位为"第一步"，离实验精度还有距离。

## 相关

- [Stack](../stack/)：面向观察性数据、无需微调的互补模型
- [PIE](../pie/)：换一个角度——只预测"哪些基因会响应"

Arc 在 Stack 的发布文章里提到，正在开发的 State 2 会吸收这两个模型的经验。

## 参考

- [Arc Institute：虚拟细胞模型 State](https://arcinstitute.org/news/virtual-cell-model-state)
- [Arc 工具页](https://arcinstitute.org/tools)
