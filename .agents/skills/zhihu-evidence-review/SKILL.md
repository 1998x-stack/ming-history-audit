---
name: zhihu-evidence-review
description: "独立审查公开文章中的历史主张、引用、反证及技术能力声明。"
---

# zhihu-evidence-review

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
独立审查公开文章中的历史主张、引用、反证及技术能力声明。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
稿件、案例版本、来源登记、研究日志。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
逐条审查报告、阻塞项与编辑建议。

## 执行
1. 拆分事实、因果、评价、意图、技术及项目状态主张，记录段落定位。
2. 核对来源原文、版本、卷次、上下文、可访问性及史源依赖；未实际访问标未核。
3. 检查日期精度、追叙、异文及引用完整性；必要时调用历史纪年、史源及反证技能。
4. 按 critical/major/minor 分类：伪造引文、无证据意图为critical；关键来源缺失或反证遗漏为major；格式为minor。
5. 任何critical/major未解决不得建议发布；记录G1–G6及人工复核缺口，AI不得自行标记人工审定。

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
核查使命措辞未预设造假，链接来源与史料依赖明确；未核外链标 blocked。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
