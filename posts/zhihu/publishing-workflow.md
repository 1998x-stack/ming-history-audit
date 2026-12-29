# 发布状态管理

registry.json 是编辑状态唯一权威；文章 YAML 的 status/version/published_at/published_url 必须与登记表同步。研究案例状态独立，不因文章发布而晋级。

| 状态 | 含义 | 允许下一状态 |
|---|---|---|
| idea | 选题待立项 | researching, archived |
| researching | 史料及技术研究 | drafting, blocked, archived |
| blocked | 缺关键材料或权限 | researching, drafting, archived |
| drafting | 正文编写 | editorial_review, blocked |
| editorial_review | 文风、证据、链接复核 | drafting, ready_for_publication, blocked |
| ready_for_publication | 已有发布底稿，待授权或最终检查 | editorial_review, published |
| published | 已实际发布且记录链接 | correction_pending, archived |
| correction_pending | 已发布文章待更正 | published, archived |
| archived | 停止维护或撤回，保留历史 | researching |

## 发布门槛
ready_for_publication 不等于已获人工审定。发布必须有真实 reviewer、approval（授权人、日期、对应版本/提交）、平台实际 URL 与时间；未获授权不得代发。若平台操作不可用，交付 Markdown 并保持待发布。首篇沿用既有状态，reviewer/approval 为空，不得伪造。

## 版本与更正
初稿0.x，首次定稿1.0；措辞/链接修订1.0.1，实质扩充1.1，重大重写2.0。已发布内容的事实性更正登记 corrections.md，保留旧版 commit、错误原文、证据、新文、日期、平台同步状态。撤回说明原因，不静默抹去记录。

## 发布后
人工登记平台链接、时间和数据采集日期。评论区线索先登记 Issue，研究验证后才修改案例。无实际数据使用 null，不把 Star、阅读量或评论当研究质量。社群运营须遵守隐私和平台规则。
