---
name: zhihu-historical-storytelling
description: "将真实历史案例转化为自然叙事、史料细读与思想推进。"
---

# zhihu-historical-storytelling

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
将真实历史案例转化为自然叙事、史料细读与思想推进。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
案例原文、时间线、史源、竞争解释。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
历史长文、主张映射及未决问题。

## 执行
1. 核对案例状态与关键原文；将事件时间、记录时间、编纂时间分开。
2. 选择一个具体字句、行为或矛盾作为入口，避免虚构场景及人物心理。
3. 按读者需要补背景；每次转折必须来自新证据、疑问或解释变化。
4. 对照史料并解释差异，保留最强反证；不把文本相邻等同因果，不把省略等同故意。
5. 逐段检查主张映射、引文、语境及结尾；详细出处放附注，正文保持流畅。

## 资源
- [专项协议](references/protocol.md)
- [输出模板](templates/result.md)
- [示范](examples/worked-example.md)
- [评估用例](evals/cases.json)

## 完成门槛
逐项检查模板字段、证据边界、实际执行记录和未解决问题。不得把示范或预期结果当实际研究。人工授权与复核必须真实存在。

## v2.0 深入资源
- [专项方法](references/advanced-method.md)
- [文风DNA](references/style-dna.md)
- [逐段编辑](examples/paragraph-editing.md)
- [正反面短文](examples/article-pair.md)
- [复杂评估](evals/advanced.json)

先锁定证据和授权边界，再使用专项方法；输出结构化检查结果及原文定位。运行 `node scripts/eval-zhihu-skills.mjs` 检查评估契约；程序通过不代表文章质量通过。

## v2.1 系列传播契约
读取 [系列身份](../../../posts/zhihu/series-identity.md)、[开头](../../../posts/zhihu/opening-patterns.md)、[结尾](../../../posts/zhihu/ending-patterns.md)、[招募](../../../posts/zhihu/community-recruitment.md)、[链接](../../../posts/zhihu/cross-linking-policy.md)、[发布检查](../../../posts/zhihu/publication-checklist.md)。
让史料、反证及认识变化推动叙事；开头接入系列，结尾落到真实未决问题。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
