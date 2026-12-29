---
name: zhihu-anti-ai-editing
description: "实质性去除模板化中文与空泛议论，保持史实、作者声音和思想深度。"
---

# zhihu-anti-ai-editing

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
实质性去除模板化中文与空泛议论，保持史实、作者声音和思想深度。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
原稿、证据映射、文风指南、作者反馈。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
完整修订稿、实质修改摘要、语义保真检查。

## 执行
1. 保存原稿版本，锁定引文、事实、限定语、反证及作者明确要求保留的结尾。
2. 标记空泛开头、重复观点、机械排比、伪反转、术语堆叠、无信息段落；按功能判断而非机械禁词。
3. 优先删除重复解释、调整段落节奏、用具体事实替代抽象词；不通过错字或虚构经历伪装人类。
4. 对照修订前后主张与引文，任何事实变化交回证据审查；不得弱化不确定性。
5. 朗读式检查衔接、自然语气及结尾；交付完整稿和改动摘要，不宣称通过AI检测器。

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
检查使命、链接、反证和贡献入口在精修后仍存在；删除重复宣传而非删除必要信息。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
