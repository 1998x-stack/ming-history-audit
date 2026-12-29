---
name: historical-claim-verification
description: "历史主张与证据核验。当用户要求判断一条史实是否成立时使用。"
---
# 历史主张与证据核验

## 输入与输出
输入：claim_id、原文、证据及反证。
输出：裁决建议与证据矩阵。

## 执行
先读取仓库 AGENTS.md 与 [专项规范](references/protocol.md)。确认任务范围、权限、已有案例及停止条件。
1. 拆解事实、因果、评价及意图。
2. 逐项定位证据。
3. 核对直接性、独立性、时距与语境。
4. 评估竞争解释。
5. 区分支持、反对、中性。
6. 提出有限裁决与置信理由。
7. 交人工复核。

## 交付
使用 [记录模板](templates/result.md)，保留 claim_id、source_id、evidence_id 与实际验证记录。不得伪造引用或人工复核。

## 失败处理
未人工复核保持 review；缺证不等于证伪。

## 验收
按 [评估案例](evals/cases.json) 检查行为。未运行测试不得报告通过。输出限制与下一步。
