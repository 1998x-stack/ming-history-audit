---
name: zhihu-topic-research
description: "筛选知乎选题、研究问题与证据成熟度，生成可执行编辑任务单。"
---

# zhihu-topic-research

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
筛选知乎选题、研究问题与证据成熟度，生成可执行编辑任务单。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
用户意图、registry.json、案例档案、读者需求。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
选题建议、编辑任务单、研究缺口与立项决定。

## 执行
1. 查 registry 和 topics，识别重复题与已有编号；未经维护者登记不占用新 ID。
2. 将主题改写为一个可回答的问题，区分宣言、案例、技术、方法与社区文章。
3. 从案例提取关键主张、来源、反证、研究状态；缺材料时调用历史检索技能或登记阻塞。
4. 按研究价值、证据成熟度、读者价值、贡献入口、维护成本各0–2分，逐项说明；成熟度0不得发布事实结论。
5. 确定读者、开头承诺、篇幅、最强反证、可执行贡献任务及停止条件；提交 brief，不自动发布。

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
选题任务单登记使命、前篇ID、独立问题及贡献任务；查重不通过则返回选题。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
