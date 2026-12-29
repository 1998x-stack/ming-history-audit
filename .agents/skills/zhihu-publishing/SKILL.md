---
name: zhihu-publishing
description: "管理文章元数据、发布门槛、版本、授权、实际平台回执及更正。"
---

# zhihu-publishing

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
管理文章元数据、发布门槛、版本、授权、实际平台回执及更正。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
稿件、registry、复核单、授权与平台能力。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
发布包、状态变更记录或阻塞说明。

## 执行
1. 读取 publishing-workflow 与 registry，核对ID、路径、版本、状态及当前提交。
2. 检查允许的状态转换、证据审查和人工授权；ready_for_publication 不等于已授权。
3. 核对标题、正文、图片版权、隐私、链接和 YAML；文章与 registry 同一提交。
4. 仅在明确授权且有实际平台工具时发布；取得真实URL与时间后才设 published；失败保持原状态并记录。
5. 发布后更正保留旧版本、证据、新文、复核人与平台同步状态；不静默覆盖。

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
执行新版发布检查；前篇链接按实际发布顺序解析，首篇豁免；用户提供链接不等于平台回执。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
