---
title: "CellGemma：预测细胞对药物和基因扰动响应的开放模型"
date: 2026-12-04T23:04:00+04:00
draft: false
tags: ["CellGemma", "虚拟细胞", "单细胞", "扰动预测", "Gemma", "Google DeepMind"]
categories: ["生物大模型"]
series: ["Google 生物大模型速览"]
description: "基于 Gemma 4 的开放权重模型，用于虚拟筛选药物和基因靶点：给定细胞和扰动，预测转录组响应。"
---

> 一句话：一个"虚拟细胞"方向的开放模型——给定细胞状态和一种扰动（药物、细胞因子或基因改变），预测细胞的转录响应，用来在做实验前先筛一遍候选。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | Google DeepMind |
| 发布时间 | 2026 年 12 月 1 日 |
| 底座 | Gemma 4 E4B，总参数约 8B，约为前代 27B 模型的六分之一 |
| 输入表示 | 把 RNA 表达谱写成"文本"：基因按表达量排序，使用近 2 万个专用基因 token；并结合分子结构和蛋白互作信息 |
| 输出 | 扰动后的细胞响应预测 |
| 训练数据 | 5.64 亿多个细胞状态 |
| 许可 | Apache 2.0，权重开放 |
| 获取方式 | Hugging Face、Google Colab、Google AI Studio |
| 硬件 | 单块工作站级 GPU 即可运行 |

对应预印本题为 *Predicting Transcriptional Responses to Diverse Perturbations with CellGemma*。

## 官方展示的案例

DeepMind 与宾夕法尼亚大学合作，针对近 2 万个人类基因和约 1.5 万种小分子做了 100 多万次虚拟模拟，目标是找到能提高甲状腺癌细胞表面 GPNMB 表达的药物，让原本耐药的肿瘤细胞能被靶向 GPNMB 的 CAR-T 细胞识别。宾大团队在细胞系中确认了一个候选药物确实有这个效果。

## 需要注意

- 上述结果是**体外概念验证**，不代表在患者身上安全或有效，体内是否成立、是否伤及正常组织都还需要研究。
- 官方称模型在 32 项基准上都优于"群体平均"基线——这是扰动预测领域的常用基线，但也是一条比较低的线，实际价值要看具体任务上的表现。
- 模型刚发布几天，目前没有独立评测。

## 参考

- [Gemma 官网](https://deepmind.google/models/gemma/)
- [TechStartups 报道](https://techstartups.com/2026/12/01/google-deepmind-unveils-cellgemma-an-open-ai-model-that-predicts-how-human-cells-respond-to-treatments-to-accelerate-cancer-research/)
- [pharmaphorum 报道（转载）](https://ramaonhealthcare.com/google-lifts-the-lid-on-its-cellgemma-ai-model/)
