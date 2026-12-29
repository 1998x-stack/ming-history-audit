# 明史考证与重修工程
## Ming History Audit & Reconstruction Project

> 让历史叙述接受证据检验，让历史研究能够公开复核。

![Status](https://img.shields.io/badge/status-bootstrap-orange) ![Method](https://img.shields.io/badge/method-evidence--driven-blue) ![Research](https://img.shields.io/badge/research-open%20historiography-blue)

## 项目使命

本项目是一项以清代官修《明史》为主要审计对象的开放历史研究工程。我们结合传统校勘学、考据学、史源学、数字人文、计算史学与人工智能，逐条核验历史主张，追溯叙述形成过程，研究事实错误、选择性遗漏、文本改写与政治性叙事偏差，最终编撰证据透明、持续修订的明代历史著作。

借鉴科学论文完整性审计与开源软件协作的经验，但不把历史解释简单等同于软件缺陷。历史材料存在散佚、依赖关系、语义变化及不可消除的不确定性。

## 研究承诺

- 原始史料优先，但不把实录、私史或档案视为天然真实。
- 区分文本差异、事实错误、解释分歧、编纂取舍和有意造假；最后一项需要独立的意图证据。
- 同等记录支持证据与反证；允许原文成立、疑点撤销和结论修订。
- 不以作者族裔、政治身份或个人好恶代替证据判断。
- AI 提供检索、对齐、假说与一致性检查；未经人类复核的输出不得标记为审定史实。
- 不虚构引文、版本、页码、档案编号或检索结果。

## 研究范围

以《明史》本纪、志、表、列传为起点，对照《明实录》《明史稿》、明代奏疏、文集、地方志、碑刻、档案及可靠现代研究。涉及不同版本时记录底本与校勘关系。关注政治、财政、军事、社会与普通人的历史经验。

## 研究工作流

1. Issue 提交可定位的历史疑点，登记原文及版本。
2. 将叙述拆成可核验的原子主张，确定范围与竞争性解释。
3. 收集史料，保存原文、出处、上下文及来源关系。
4. 对齐文本，校验纪年、人物、官职、地理和因果关系。
5. 主动寻找反证，说明缺失材料与检索边界。
6. 提交案例 PR，由独立复核者检查证据和推断。
7. 形成可撤销的裁决；仅经审定的修订进入重修文本。
8. 记录版本、异议及后续更正。

裁决：待考、原文成立、确认错误、解释争议、证据不足。裁决与研究进度分别记录。

## 仓库结构

| 路径 | 职责 |
|---|---|
| [AGENTS.md](AGENTS.md) | AI Agent 执行契约 |
| [.agents/skills/](.agents/skills/) | 专业研究技能 |
| [docs/raw/](docs/raw/) | 项目基础研究文档 |
| [cases/](cases/) | 独立案例档案 |
| [corpus/](corpus/) | 文献目录与来源登记 |
| [benchmarks/](benchmarks/) | 经人工核验的测试集 |
| [scripts/](scripts/) | 可重复研究工具 |
| [posts/](posts/) | 知乎等公众传播稿件 |
| [reconstruction/](reconstruction/) | 新编明史及证据映射 |

## 研究白皮书 v0.2

- [研究愿景与学术定位](docs/raw/research-vision.md)
- [历史审计研究方法论](docs/raw/research-methodology.md)
- [历史异常分类与判定标准](docs/raw/historical-anomaly-taxonomy.md)
- [史料语料库与版本登记白皮书](docs/raw/historical-corpus-registry.md)
- [证据核验、裁决与复核协议](docs/raw/evidence-verification-protocol.md)
- [AI Agent 技术架构与可重复研究设计](docs/raw/ai-agent-architecture.md)
- [分阶段研究路线图与验收指标](docs/raw/research-roadmap.md)
- [开放研究社区治理与传播规范](docs/raw/community-governance.md)

十项研究技能见 [.agents/skills/README.md](.agents/skills/README.md)。异常分类采用 A01–A20，保留八个 family；异常不等于裁决。当前文档为设计草案，尚无真实案例评估。

## 如何参与

欢迎历史学、计算机科学、工程技术、数字人文研究者及明史爱好者。贡献资格以研究兴趣、证据纪律与协作行为为准。

从 [Issues](https://github.com/1998x-stack/ming-history-audit/issues) 提交疑点，或选择已有任务；阅读 AGENTS.md 与 CONTRIBUTING.md；小范围提交 PR，附证据和反证。不要在未经核验时公开指控个人或群体。

社区规划包括知乎、微信群、QQ群、知识星球。正式研究成果以 GitHub 为准；群聊中的线索必须进入可复核档案。社区入口待公布。

## 路线图

- P0：基础设施、研究规范、史料登记。
- P1：少量试点案例，检验研究与复核流程。
- P2：建设文本对齐、史源追踪与异常检测工具及基准集。
- P3：扩大逐卷审计，公开争议与修订记录。
- P4：按专题及卷次发布新编明史，持续校订。

阶段晋级取决于证据质量和复核能力，而非案例数量。

## 引用、版权与治理

引用案例时注明仓库、案例编号、提交 SHA、版本及访问日期。古籍原文与现代点校、译注、影印和数据库的权利状态分别审查；未经许可不上传受保护的完整资源。代码与原创研究成果的许可方案待维护者确认，公开可见不等于已授予开源许可。

## 当前状态

Repository v0.2：研究白皮书与十项 Skills 初版已建立，进入规范审阅与试点准备阶段。尚无经过项目独立复核的历史裁决，不宣称已完成明史纠谬。

**以证据为共同语言，以公开复核为研究纪律。**
