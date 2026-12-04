---
title: "Minerva：用基因组语言模型挖掘非编码元件"
date: 2026-12-04T23:47:00+04:00
draft: false
tags: ["基因组学", "Arc Institute"]
categories: ["生物大模型"]
series: ["genome-interpretation"]
series_order: 4
description: "不生成新序列，而是从已有基因组里找出被常规注释漏掉的 RNA 结构和相互作用。"
---

> 一句话：不做生成，而是反过来用基因组语言模型去发现已经存在、却被常规注释方法漏掉的生物学。

## 它解决什么问题

细菌基因组里有大量核酸酶、核糖开关、CRISPR RNA 这类非编码元件，但现有注释体系以蛋白为中心、依赖同源比对，非编码区很容易被忽略。Minerva 绕开比对，直接从序列预测哪些位置之间存在相互作用。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | 斯坦福大学与 Arc Institute（Li, Brixi 等） |
| 论文 | *Coevolutionary mining of prokaryotic non-coding elements with a genome language model*，bioRxiv，2026 年 9 月 |
| 模型规模 | 6.5 亿参数的双向基因组语言模型，训练于细菌 DNA |
| 预测对象 | ncRNA 碱基配对、单体蛋白接触、重复序列基序 |
| 关键技术 | 交互头（interaction heads）与分类雅可比指纹（categorical Jacobian fingerprinting） |
| 获取方式 | GitHub（`garykbrixi/minerva`）、Hugging Face、PyPI（`minerva-dna`） |

输入格式有点特别：编码区用大写氨基酸、基因间区用小写碱基，混合写在同一条序列里，并用符号标注正负链。

## 官方报告的结果

- 预测速度快，且不需要做多序列比对——这是相比以往共进化方法的主要改进。
- 在预测出的基因间区碱基配对中，有 84.3% 此前没有注释。
- 作者称每个基因组能指向数百个新的候选 RNA 和重复元件。

## 需要注意

- 训练和验证都集中在原核生物，推广到其他类群需要另行适配。
- 预印本尚未经同行评审，预测出的"新元件"仍是候选，需要实验确认。

## 参考

- [Arc Institute 工具页](https://arcinstitute.org/tools)
- [bioRxiv 预印本](https://www.biorxiv.org/content/10.64898/2026.09.22.753630v1)
- [GitHub：garykbrixi/minerva](https://github.com/garykbrixi/minerva)
