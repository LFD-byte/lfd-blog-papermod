---
title: "AlphaGenome Atlas：90 亿个单碱基变异的预计算图谱"
date: 2026-12-04T23:02:00+04:00
draft: false
tags: ["AlphaGenome", "基因组学", "变异效应预测", "数据库", "Google DeepMind"]
categories: ["生物大模型"]
series: ["Google 生物大模型速览"]
description: "不是新模型，而是一个数据库：把人类基因组所有可能的单碱基替换都用 AlphaGenome 预先算了一遍。"
---

> 一句话：它不是新模型，而是把 [AlphaGenome](../alphagenome/) 对全基因组每一个可能的单碱基替换的预测结果预先算好、做成可查询的数据库。

## 为什么是 90 亿

人类基因组约 30 亿个碱基，每个位置都可以换成另外三种碱基之一，合计约 90 亿种单核苷酸变异（SNV）。逐个跑模型或逐个做实验都不现实，所以 DeepMind 一次性全部算完。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Google DeepMind |
| 发布时间 | 2026 年 9 月 8 日 |
| 规模 | 约 90 亿个 SNV，数据量约 1 PB |
| 内容 | 每个变异对应数千项分子效应预测，覆盖数百种人和小鼠的细胞类型与组织 |
| 获取方式 | 网页门户（非商业研究免费，不需要写代码）；也可通过 AlphaGenome API 访问 |

## 两个值得知道的组成部分

- **AVI 评分（AlphaGenome Variant Impact）**：把 AlphaGenome、AlphaMissense 等特征合成一个综合影响分数，编码区和非编码区的变异可以放在同一把尺子上排序；分数还能拆解成可解释的分项，提示是哪种分子机制受到影响。
- **序列基序目录**：与 Stowers 研究所合作，整理了 2,500 多个反复出现的 DNA 序列基序，并标注到全基因组上。

## 适合做什么

- 对 GWAS 位点或罕见病候选变异做快速排序，再决定哪些值得做实验。
- 不想自己部署或调用模型时，直接查现成结果。

## 需要注意

- 里面全部是**模型预测**，继承了 AlphaGenome 本身的局限；用于得出结论前仍需要实验或独立证据。
- 基于参考基因组计算，只覆盖单碱基替换，不包含插入缺失和结构变异。

## 参考

- [DeepMind 博客：AlphaGenome Atlas](https://deepmind.google/blog/alphagenome-atlas-a-predictive-map-of-every-possible-dna-letter-change-in-the-human-genome/)
- [Google 博客：AlphaGenome Atlas: a high-resolution map of human DNA](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/alphagenome-atlas/)
- [IEEE Spectrum 报道](https://spectrum.ieee.org/alphagenome-atlas)
- [AlphaGenome 项目主页](https://deepmind.google/science/alphagenome/)
