# 专项执行协议

## 权威规范
仓库根 AGENTS.md；posts/zhihu/writing-standard.md、manifesto-style-guide.md、publishing-workflow.md、registry.json。按任务读取关联案例与历史研究 Skills。

## 检查点
### P1
读取 publishing-workflow 与 registry，核对ID、路径、版本、状态及当前提交。
记录输入定位、执行结果、失败与下一步；未执行标 not_run。

### P2
检查允许的状态转换、证据审查和人工授权；ready_for_publication 不等于已授权。
记录输入定位、执行结果、失败与下一步；未执行标 not_run。

### P3
核对标题、正文、图片版权、隐私、链接和 YAML；文章与 registry 同一提交。
记录输入定位、执行结果、失败与下一步；未执行标 not_run。

### P4
仅在明确授权且有实际平台工具时发布；取得真实URL与时间后才设 published；失败保持原状态并记录。
记录输入定位、执行结果、失败与下一步；未执行标 not_run。

### P5
发布后更正保留旧版本、证据、新文、复核人与平台同步状态；不静默覆盖。
记录输入定位、执行结果、失败与下一步；未执行标 not_run。

## 交接契约
- 文章ID/版本/commit
- 旧状态与拟新状态
- 复核及授权记录
- 平台回执或阻塞
- 同步与更正记录

## 失败模式
仅提交GitHub便将知乎状态改为published。
发现此类问题应停止相应状态晋级，保留原始记录，交回责任技能或人工维护者。
