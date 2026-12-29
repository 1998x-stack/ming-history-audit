---
name: zhihu-community-growth
description: "以真实研究贡献为目标设计知乎传播、社群入门、反馈回流和运营复盘。"
---

# zhihu-community-growth

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
以真实研究贡献为目标设计知乎传播、社群入门、反馈回流和运营复盘。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
文章、真实社区状态、维护能力、实际运营数据。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
贡献入口、反馈分流方案、运营复盘与实验计划。

## 执行
1. 确认真实渠道、维护者容量和目标读者；不存在的群或活动标计划。
2. 按历史、计算机、工程及普通读者设计低门槛任务，明确输入、完成标准和反馈路径。
3. 将评论线索分流为史料、反证、技术问题、一般讨论；经同意及脱敏后登记GitHub Issue。
4. 定义阅读、收藏、有效线索、首次贡献者、通过复核贡献、纠错耗时；未知填null，记录窗口与来源。
5. 设计小规模可检验运营实验，禁止刷量、骚扰、虚假账号及按族裔排斥；复盘后调整，不自动建群或发消息。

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
按专业提供可完成的首次贡献任务；社群未确认不宣称开放，线索授权脱敏回流。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
