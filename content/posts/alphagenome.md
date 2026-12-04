---
title: "AlphaGenome：读懂非编码区的 DNA 序列模型"
date: 2026-12-04T23:01:00+04:00
draft: false
tags: ["AlphaGenome", "基因组学", "变异效应预测", "Google DeepMind"]
categories: ["生物大模型"]
series: ["Google 生物大模型速览"]
description: "Google DeepMind 的 DNA 序列到功能模型：输入 100 万碱基，预测数千种调控信号。"
---

> 一句话：给它一段最长 100 万碱基的 DNA，它预测这段序列在不同组织和细胞系里的调控活性，并据此给变异打分。

## 它解决什么问题

人类基因组里编码蛋白质的部分只有约 2%，剩下约 98% 的非编码区负责调控基因何时、何地、以多大强度表达。大量疾病相关变异落在这些区域，但它们的作用很难靠实验逐个验证。AlphaGenome 的目标是直接从序列预测调控功能。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Google DeepMind |
| 时间线 | 2025 年 6 月以 API 预览形式发布；2026 年 1 月 28 日论文发表于 *Nature*，同时公开代码与权重 |
| 输入 | 最长 100 万碱基（1 Mb）的 DNA 序列 |
| 输出 | 11 类模态、数千条预测轨道：基因表达、剪接、染色质可及性、组蛋白修饰、转录因子结合、三维接触等 |
| 训练数据 | 人和小鼠的基因组功能数据 |
| 获取方式 | AlphaGenome API（面向非商业研究），以及开源的模型代码和权重 |

## 怎么用来看变异

把参考序列和带变异的序列分别送进模型，比较两次预测的差值，就得到该变异对各项分子表型的预测影响。论文报告它在 26 项变异效应预测基准中的 25 项上超过了此前的主流模型。

## 需要注意

- 训练数据只有人和小鼠，在其他物种上的表现没有验证。
- 预测的是**组织和细胞系层面**的平均信号，细胞类型分辨率有限——这正是后续 [AlphaGenome 2](../alphagenome-2/) 要解决的问题。
- 输出是模型预测，不是实验测量，仅供研究使用。

## 相关

- [AlphaGenome Atlas](../alphagenome-atlas/)：用它把全基因组所有单碱基变异预先算好的数据库
- [AlphaGenome 2](../alphagenome-2/)：细胞类型分辨率的下一代模型

## 参考

- [DeepMind 博客：AlphaGenome: AI for better understanding the genome](https://deepmind.google/blog/alphagenome-ai-for-better-understanding-the-genome/)
- [SiliconANGLE：Google DeepMind open-sources AlphaGenome](https://siliconangle.com/2026/01/28/google-deepmind-open-sources-alphagenome-medical-research-model/)
- [新华网：AlphaGenome 登上《自然》封面](https://www.news.cn/tech/20260130/912bf1f194ea4d5c8b8961a5513e73ae/c.html)
