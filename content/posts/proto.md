---
title: "Proto：生成式生物学的高级编程语言"
date: 2026-12-04T23:52:00+04:00
draft: false
tags: ["生物设计", "Arc Institute"]
categories: ["生物大模型"]
series: ["generative-design"]
series_order: 3
description: "不是新模型，而是把各种生物 AI 模型串起来的编程框架，用一组抽象原语描述 DNA、RNA、蛋白的设计流程。"
---

> 一句话：它本身不是基础模型，而是一层编排框架——用少量抽象原语把各种生成和预测模型组合成一个设计流程。

## 它解决什么问题

生成式生物学的工具高度专门化：蛋白设计工具多半只处理单个分子，生成式基因组学受限于天然的基因组结构，彼此难以组合或扩展。Proto 的做法是在功能和语义层面定义模块，而不是在序列层面，再依靠生成模型去设计满足约束的序列。

## 基本信息

| 项目 | 内容 |
|---|---|
| 开发方 | 斯坦福大学与 Arc Institute（Merchant、Guo、Viggiano 等，Brian Hie 团队） |
| 论文 | *A high-level programming language for generative biology with Proto*，bioRxiv，2026 |
| 覆盖模态 | DNA、RNA、蛋白、配体及它们之间的相互作用 |
| 使用方式 | Python 库（本地）、云端 API、拖拽式网页界面，以及面向 AI 智能体的接口 |
| 许可 | MIT，开源 |
| 代码 | `evo-design/proto-language`、`evo-design/proto-tools` |

底层的 `proto-tools` 把结构预测、蛋白语言模型、反向折叠、序列与结构比对、基因注释等工具各自装进隔离环境，通过统一的 Python 接口调用；同时也可以作为 MCP 服务暴露给编程智能体。

## 一个值得注意的设计取向

Proto 被有意设计成人和 AI 智能体都能流利使用的语言——可以用自然语言指令让编程智能体写出 Proto 程序，再由框架去执行。

## 实验验证

论文中用 Proto 设计了可变剪接的内含子，并在人类细胞系中做了实验验证。作者同时说明，另外几个设计流程和几个较大的智能体示例只是计算演示，没有实验数据。

## 需要注意

- 预印本尚未经同行评审，性能表述均为作者的报告结果。
- 智能体生成的代码只是设计方案，不等于实验证据。

## 参考

- [Arc Institute：Proto](https://arcinstitute.org/news/proto)
- [工具页](https://arcinstitute.org/tools/proto)
- [GitHub：proto-language](https://github.com/evo-design/proto-language)
