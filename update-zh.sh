#!/usr/bin/env bash
# Todo Kanso 简体中文「自持副本」更新脚本
# 作用：上游出新版本时，把新版代码 + 中文层合到一起，重装成 local.todo-kanso。
# 中文层是一个提交（提交信息含 "zh-CN"）：新增 src/ui/zh.ts + 在两个入口 import + statusBarText/manifest 文案。
#
# 用法：
#   ./update-zh.sh            # 拉取并更新到最新 vX.Y.Z
#   ./update-zh.sh v0.6.0     # 更新到指定上游 tag
set -euo pipefail
cd "$(dirname "$0")"

echo "== 拉取上游 tags =="
git fetch origin --tags --prune

TARGET="${1:-}"
if [ -z "$TARGET" ]; then
  TARGET="$(git tag -l 'v*' --sort=-v:refname | head -1)"
fi
echo "目标上游版本: $TARGET"

ZH_COMMIT="$(git log --all --grep='zh-CN' --format='%H' -1)"
if [ -z "$ZH_COMMIT" ]; then echo "找不到中文层提交（信息含 zh-CN），中止"; exit 1; fi
echo "中文层提交: $ZH_COMMIT"

BR="zh-cn-${TARGET#v}"
echo "== 基于 $TARGET 建立 $BR 并应用中文层 =="
git checkout -B "$BR" "$TARGET"
if ! git cherry-pick "$ZH_COMMIT"; then
  echo
  echo "!! cherry-pick 有冲突。中文层是新增文件 + 少量小改，通常冲突在："
  echo "   - src/ui/panel.ts / board.ts 的 import './zh' 行（保留即可）"
  echo "   - src/model.ts 的 statusBarText 文案"
  echo "   - orca-plugin.json 的 title/description/statusBar 文案"
  echo "   解决后：git add -A && git cherry-pick --continue"
  exit 2
fi

echo "== 校验（类型/渲染）=="
orca plugin check . || { echo "check 未通过，请修好再装"; exit 3; }

echo
echo "== 重装（会给出新指纹，按提示批准一次）=="
orca plugin install "$(pwd)" --json || true
echo "接着执行：orca plugin install \"$(pwd)\" --json --approve <上面的 ap1- 指纹>"
echo "装好后：orca plugin restart local.todo-kanso"
