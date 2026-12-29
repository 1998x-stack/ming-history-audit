---
name: zhihu-manifesto-writing
description: "撰写具有使命感、思想兴奋感与技术诚实的开放史学宣言。"
---

# zhihu-manifesto-writing

版本 2.1.0（扩展规范；语义评估需独立执行）

## 触发与边界
撰写具有使命感、思想兴奋感与技术诚实的开放史学宣言。 不适用于未经授权的外部发布、史实裁决或社群操作。先读根 AGENTS.md、posts/zhihu/AGENTS.md 及相关编辑规范；冲突以证据纪律为准。

## 输入
编辑任务单、真实项目状态、史料与作者授权的声音。缺关键输入先定位现有档案；无法取得则记录 blocked，不补造。

## 输出
完整中文文章及独立编辑说明。

## 执行
1. 确认文章核心承诺和真实项目进度；读取首篇及 manifesto 指南，不复制其结构。
2. 前300字进入使命或具体发现，避免长背景；用可验证目标建立意义感。
3. 选择一个真实研究细节，展示技术如何降低成本以及仍需人工完成的工作。
4. 将反证和不确定性纳入叙事，让读者看到研究如何改变判断。
5. 提供真实参与入口，区分已实现与愿景；按六项0–2分自评并解释，低于10建议修订，事实红线直接退回。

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
从五种开头与四种结尾中选择或自创；使命与重修目标自然进入前段，不复制宣言。
输出必备项检查及阻塞理由。回归场景：精修删除前篇链接或将未核链接标已验证，必须判失败；首篇无前篇链接不判失败。新增规则尚未独立语义评估。
