# Changelog

## 0.1.0 (2026-08-17)

首个公开版本。

### Added

- `preset.yml` / `agent.cordis.yml`：AICC Main Brain preset 组合（主脑编排 persona + 完整工具集 + 技能挂载）
- `main-brain-gate.js`：根会话执行门禁——pre-execute 瀑布拦截根会话直接调 write/edit/pwsh/bash，子代理自动放行
- `skills/aicc-law/SKILL.md`：AI-LAW 规则速查（派发/验收/状态/额度判断前必读；复核触发清单；P0 红线）
- `package.json`：`dsh.bundle.patch` manifest，支持 `dsh plugin add` 一键安装
- MIT 许可，npm 发布配置 `access: public`
