---
title: "AlphaGenome 2：把变异效应预测做到细胞类型层面"
date: 2026-12-04T23:03:00+04:00
draft: false
tags: ["基因组学", "单细胞", "Google"]
categories: ["生物大模型"]
series: ["genome-interpretation"]
series_order: 3
description: "AlphaGenome 的下一代：条件化模型，按指定的细胞类型或状态预测 DNA 序列和变异的调控效应。"
---

> 一句话：在 [AlphaGenome](../alphagenome/) 的基础上，把预测对象从"组织平均"细化到具体的细胞类型和细胞状态，连接单细胞生物学与人类遗传学。

## 和上一代的核心区别

初代模型一次并行输出很多组织和细胞系的预测，模型容量被摊薄。AlphaGenome 2 改成**条件化模型**：每次只针对一个指定的生物学条件（某个组织、细胞类型或状态）做预测，并且这个条件信息贯穿整个网络。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Google DeepMind |
| 发布时间 | 2026 年 11 月 11 日（同日发布 bioRxiv 预印本） |
| 输入 | 100 万碱基的 DNA 序列 + 一个目标条件 |
| 条件来源 | 参考目录中的条件，或用户自己的单细胞数据（经"细胞编码器"编码） |
| 输出 | 基因表达、组蛋白修饰、染色质可及性，以及新增的 DNA 甲基化 |
| 训练数据 | 人和小鼠的 bulk 与单细胞数据，1 亿多个细胞图谱，覆盖 68 种组织 |
| 获取方式 | AlphaGenome API（非商业研究），附 Colab 教程；商业用途通过 Google Cloud 内测 |

官方博客没有说明这一代是否公开权重。

## 官方报告的结果

- 找出的"在细胞中改变基因表达的变异"数量接近上一代最优模型的两倍。
- 在 TenK10K 数据集（28 种免疫细胞类型）上，定位到因果变异的比例为 30%，对照为 16%；预测对基因效应方向的比例为 43%，对照为 23%。
- 对新的单细胞数据不需要重新训练，几十个细胞就能作为条件输入。
- 能做模态补全：给定一种测量（如单细胞表达），预测未测量的读数（如染色质可及性）。
- 提供了 GWAS 变异在数百种细胞和组织条件下的预计算结果。

## 需要注意

- 30% 的因果变异召回率同时意味着多数变异仍然找不到。
- 以上数字来自官方博客和预印本，尚未经同行评审，我没有查到独立评测。
- 仅供研究使用，未经临床或诊断验证。

## 参考

- [DeepMind 博客：AlphaGenome 2](https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/)
- [bioRxiv 预印本](https://www.biorxiv.org/content/10.64898/2026.11.11.765857)
- [AlphaGenome API 文档](https://www.alphagenomedocs.com/)
