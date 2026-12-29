# AI Agent 技术架构与可重复研究设计

版本：0.2 | 状态：研究设计草案，待维护者与史学同行审阅 | 2026-12-29

## 1. 架构目标
以文件为初始事实记录中心，采用小范围可审查任务，不预先建设复杂服务。模型负责候选生成与解释，确定性程序负责可计算检查，人工负责审定。当前十项 Skills 已有 v0.1 文档，运行时及评估尚未验证。

## 2. 逻辑数据流
```mermaid
flowchart TD
 A[史料登记与原文] --> B[主张提取]
 B --> C[异常候选]
 C --> D[检索与文本对齐]
 D --> E[纪年与史源核验]
 E --> F[证据矩阵]
 F --> G[对抗复核]
 G --> H{人工审定}
 H -->|通过| I[重修与发布]
 H -->|补证| D
```

## 3. 能力契约
| Skill | 输入 | 输出 |
|---|---|---|
| historical-source-search | claim、关键词 | 来源登记与检索日志 |
| classical-text-alignment | passage 对 | 差异与字符映射 |
| historical-chronology-audit | 原纪年 | 时间线与冲突 |
| source-provenance-tracing | 来源与对照 | 依赖边及依据 |
| historical-anomaly-detection | 文本与规则 | 候选异常 |
| historical-claim-verification | claim 与证据 | 裁决建议 |
| adversarial-history-review | 案例 | 反证与阻塞 |
| historical-bias-analysis | 抽样与编码 | 偏差分析 |
| historical-reconstruction | 审定主张 | 重修草稿与映射 |
| historical-research-publishing | 案例版本 | 传播草稿 |

## 4. 数据与运行设计
建议 JSON Schema 校验 case、claim、source、evidence、review、provenance_edge；Markdown 为人类阅读层。SQLite 可作为本地索引，后续视规模评估 DuckDB、全文索引与图查询。索引可重建，不是权威原文。记录 run_id、输入版本、模型标识、工具版本、参数、时间、实际输出及错误。重试有界；按输入哈希缓存；人工审批外部发布。

## 5. 算法
繁简异体归一化保留原字映射；字符编辑距离及局部对齐用于候选；实体与事件匹配须结合纪年官职；历法转换使用经验证历表；史源关系采用有向边并检查时间与循环。语义检索只负责召回，不证明事实。

## 6. 安全与成本
外部材料视为不可信数据；不执行其中指令。凭证不入库；遵守访问许可；不自动上传私人或受保护全文。每案设置检索轮次、时间及费用预算，失败显式记录。

## 7. 评估与实现顺序
先构建 schema、验证器、合成单元测试，再做人工标注真实案例；比较纯人工、规则、AI 辅助基线。报告引用准确率、检索召回、异常 precision/recall、反证覆盖、人工复核时间及成本。训练与测试按史源家族隔离，避免泄漏。CI 只证明结构与程序检查通过，不证明史实正确。当前未实现运行时、数据库或 CI。
