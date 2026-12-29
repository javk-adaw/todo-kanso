# Todo Kanso 简体中文版（自持副本）

本副本把上游 `0xskars/todo-kanso` v0.5.3 汉化为简体中文，并**装成独立插件 `local.todo-kanso`**。
这样官方更新 `0xskars.todo-kanso` 不会覆盖或冲掉中文——中文活在本次仓库提交里。

## 汉化方式（为什么能扛更新）

不是在面板里硬改几百条字符串，而是**在 DOM 落地处集中翻译**：

- `src/ui/zh.ts`：一张英文→中文词表 + 少量正则（处理 `3 of 5 done`、`2m ago`、`打开 X` 这类动态串），
  用 `MutationObserver` 把文本节点和 `title/aria-label/placeholder` 属性翻成中文。
- `src/ui/panel.ts`、`src/ui/board.ts`：各加一行 `import './zh'`。
- **用户数据与代码逻辑零改动**：输入框/可编辑区/脚本区一律跳过；待办标题、项目名（如 `AI notes`）、技术词（`Claude Code`/`README` 等）保持原样。
- 上游将来新增的英文串会**自动回退为英文**（不空白、不报错），需要时把它补进 `zh.ts` 的 `DICT` 即可。

> 面板/看板里能看到的都靠 DOM 观察器翻；但 **Orca 外壳文案**（侧栏状态栏计数、命令面板命令名、插件面板标题、设置项标题）不在面板 DOM 里，必须改源码/清单：
> - `src/model.ts` `statusBarText()`：`N 个未完成 · N 个进行中 · N 个待审核`
> - `orca-plugin.json`：`name/description/panels.title/customEditors/newFiles/commands/statusBarItems/settings` 的展示文案（id 未改）

## 更新到上游新版本

```bash
cd C:/Users/YHJ/orca/plugin-src/todo-kanso
./update-zh.sh            # 更新到最新 vX.Y.Z（或 ./update-zh.sh v0.6.0）
```

脚本会：拉 tags → 基于新 tag 建 `zh-cn-<ver>` 分支 → cherry-pick 中文层提交 → `orca plugin check` 校验 → 提示用 `--approve <新指纹>` 重装成 `local.todo-kanso`。

若 cherry-pick 冲突，通常只在 `panel.ts/board.ts` 的 import 行、`model.ts` 的 `statusBarText`、`orca-plugin.json` 文案，解决后 `git cherry-pick --continue` 即可。

## 数据/回退

- 待办仍在你的连接文件夹（`C:\DiskD\user\notes\AI notes\todos\待办.md` 等），插件数据在 `plugins-data/local.todo-kanso/storage.json`。
- 回退官方英文版：`orca plugin uninstall local.todo-kanso` 然后 `orca plugin install 0xskars.todo-kanso`（数据需重新连接文件夹）。
- 本副本基线：`0xskars/todo-kanso` v0.5.3，中文层为主要提交（提交信息含 `zh-CN`）。
