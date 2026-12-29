// The Guide page: what Todo Kanso does, in short sections, and instructions to hand an agent.
import { esc } from './html'
import { inline } from './markdown'
import { BOARD_ICON, COPY, copyButton, EXPAND_ICON, type Copied } from './view'

/** A list file, as the Guide and the agent instructions show it. */
export const LIST_EXAMPLE = [
  '---',
  'kanso: list',
  '---',
  '',
  '## Doing',
  '- [ ] GEN-2 Ship dark mode !high #ui acme/web#42 due:2026-12-20',
  '  Follow the Orca theme in every view.',
  '  Notes:',
  '  Safari still flashes white on load.',
  '  - [x] GEN-5 Theme tokens #ui done:2026-12-06',
  '  - [ ] GEN-7 Details drawer !med @review',
  '',
  '## Ready',
  '- [ ] GEN-9 Rotate the GitHub token !high #security'
]

/** Ready to paste into AGENTS.md, CLAUDE.md or a prompt; true for installed plugins (see model.ts handoffText, todofile.ts). */
export const AGENT_BRIEF = `## Todo Kanso

The user keeps to-dos in Todo Kanso, a to-do list in Orca.

- A to-do handed to you starts with \`Todo Kanso to-do <ADDRESS>: <title>\`, then its description (what done looks like), \`Notes:\` and \`Links:\`.
- Name the address, such as WEB-12, when you report on a to-do.

In a project connected to a folder, each to-do is also a \`.md\` file in that folder of its repo; the hand-off names it on a \`File:\` line.

- Files keep their names; to-dos created in Todo Kanso are named \`<ADDRESS>.md\`. \`README\`, \`INDEX\`, \`CHANGELOG\`, \`AGENTS\` and \`CLAUDE\` files, and names starting with \`_\` or \`.\`, are not to-dos.
- Front matter: \`id\`, \`ref\`, \`parent\`, \`title\`, \`status\`, \`priority\`, \`labels\`, \`links\`, \`created\`, \`updated\`, \`completed\`. Other keys are kept. The description follows; notes go under \`## Notes\`.
- You may change \`status\` (backlog, ready, doing, review, done) and the notes; then set \`updated\` to the current UTC time. Never change \`id\` or \`ref\`.
- An address a file already has is kept as written; Todo Kanso adds one only when it is missing.
- When you finish, set \`status: review\`.
- A sub-issue is a file with \`parent: <ADDRESS>\`, its parent's address; a sub-issue cannot have its own.
- To add a to-do, create a new \`.md\` file in the folder; only \`title\` is needed:

\`\`\`md
---
title: What needs doing
---
\`\`\`

A folder may also hold list files: \`.md\` files whose front matter has \`kanso: list\`. Each checkbox line is a to-do:

\`\`\`md
${LIST_EXAMPLE.join('\n')}
\`\`\`

- The \`## Backlog\`, \`## Ready\`, \`## Doing\`, \`## Review\` or \`## Done\` section above a line is its status; \`[x]\` is done.
- A line is \`- [ ] <ADDRESS> <title>\`, then any of \`!high\` \`!med\` \`!low\`, \`#label\`, links and \`key:value\` fields.
- Lines indented two spaces under it are its description; an indented checkbox is a sub-issue.
- A line \`Notes:\` under the description starts its notes: the lines after it, indented the same.
- A done line carries \`done:YYYY-MM-DD\`, the day it was done; keep a \`created:\` date as written.
- To add a to-do, add one line at the end of its section, without an address; Todo Kanso gives it one.
- To update a to-do, change only its own lines. Keep every address as written; never renumber or reuse one.
- When you finish one, move its lines under \`## Review\`; for a sub-issue, add \`@review\`.

Common mistakes in a list file:

- \`- [] \` or \`-[ ]\`: write \`- [ ] \`, with a space in the brackets and after the dash.
- \`!urgent\`: the priorities are \`!high\`, \`!med\` and \`!low\` only.
- \`@done\`: mark a line done with \`[x]\`.
- Renumbering addresses: an address never changes, even out of order.
- Deleting a finished line: check it with \`[x]\` instead; a deleted line deletes its to-do.

Todo Kanso reads file changes within a few seconds. A line it cannot read is shown to the user, and its to-do stays as it was until the line reads again.

Optional, on development loads only: \`orca plugin dev request local.todo-kanso todos.list --json\`
`

/** Quick add examples, as typed. */
export const QUICK_ADD_EXAMPLES = ['Fix login on Safari #auth !high +web', 'Review acme/web#42 !low']

type Key = { keys: string[]; text: string }
/** `items`: inline markdown; `{expand}` and `{board}` stand for the header's icons. */
type Section = { id: string; title: string; lead?: string; items: string[]; code?: string[]; keys?: Key[]; after?: string }

export const GUIDE_SECTIONS: readonly Section[] = [
  {
    id: 'basics',
    title: '基本',
    items: [
      '五种状态：积压、就绪、进行中、审核中、已完成。点圆圈把待办标记为完成；拖动即可移动。',
      '列表或看板：点标题栏的 {board} 切换。{expand} 会在独立的大标签页里打开。',
      '点 **所有工作** 可只看某个项目、仓库或工作区。',
      '该菜单里的 **跟随工作区** 显示 Orca 中打开的仓库：对应它的项目，否则显示它的待办；选择其他项即关闭跟随。',
      '**优先级** 一次只看一档；顶部横条按状态显示你的进度。',
      '点开一条待办看详情：描述、清单、标签、链接和智能体。',
      '子任务只拆一层；在快速添加里用 `^WEB-12` 把新待办挂到 WEB-12 之下。',
      '项目可以把待办放进它的仓库，一条一个文件，或许多条放进一个列表文件；详见“待办即文件”。',
    ]
  },
  {
    id: 'quick-add',
    title: '快速添加',
    lead: '在“添加待办”里输入并按回车：',
    code: QUICK_ADD_EXAMPLES,
    items: [
      '`#label` 添加一个标签。',
      '`!high` `!med` `!low` 设置优先级。',
      '`+project` 归到某个项目下，无论新旧。',
      '`^WEB-12` 把它设为 WEB-12 的子任务，带上它的项目和标签。',
      '链接和 `owner/repo#123` 会变成链接标签。',
    ]
  },
  {
    id: 'keys',
    title: '快捷键与手势',
    keys: [
      { keys: ['/'], text: '搜索待办。' },
      { keys: ['Esc'], text: '关闭详情、页面或搜索。' },
      { keys: ['⌘[', '⌘]'], text: '后退 / 前进；Windows 与 Linux 用 Ctrl。' },
    ],
    items: [],
    after: '鼠标的侧键前进 / 后退和双指滑动手势同效，作用于指针所在的面板：待办或笔记。'
  },
  {
    id: 'agents',
    title: '与智能体协作',
    lead: '每条待办都有地址，如 `WEB-12`；在详情里点它可复制。详情里的 **智能体** 之下：',
    items: [
      '**开始** 会在工作区里用这条待办作为提示词打开一个智能体。',
      '**关联过去的会话** 接上你之前跑过的会话。',
      '**发送到会话** 把待办粘贴进运行中智能体的提示里。其他工作区的智能体会优先显示。',
      '**复制给智能体** 复制同一份交接内容，供别处使用。',
      '已关联的智能体显示实时状态；点一下可跳回或恢复它。',
      '状态跟随智能体：工作中 → 进行中，完成 → 审核中。',
      '在 Orca 中运行的智能体也能自己认领一条待办（仅开发加载时通过 CLI）。',
      '在已连接文件夹的项目里，交接内容会写明待办所在文件。Todo Kanso 读不了的文件会列在“管理项目”的项目下；用 **发送给智能体** 或 **复制说明** 让智能体转换它们。',
      '文件夹内或仓库根目录的 todo.txt 也会显示在那里；**导入** 为每个任务写一个文件并保留原文件。智能体拆分多任务文件后原文件仍在：把它的名字列进 `.kansoignore`，Todo Kanso 就不再读取它。',
      '把一条大待办拆成子任务，各交给自己的智能体；每份交接都写明它的父任务。',
    ]
  },
  {
    id: 'files',
    title: '待办即文件',
    lead: '项目可以把待办放进它仓库里的文件夹：每个 `.md` 文件就是一条待办，Todo Kanso 让两边保持同步。文件大致如下：',
    code: ['---', 'title: Fix login on Safari', 'status: ready', 'priority: high', '---', 'Done when Safari logs in.'],
    items: [
      '`---` 之间的行是前言（front matter）：简短的 `key: value` 设置。只有 `title` 必填；下方的文字是描述。',
      '要连接，点标题栏的文件夹按钮，或到“设置 › 项目”里的 **连接文件夹**。选择仓库、文件夹和项目。',
      '找不到仓库？用 **输入文件夹路径**（无仓库时自动出现）。输入一个已存在的待办文件夹。WSL 请用形如 `\\\\wsl.localhost` 开头再加发行版名的共享路径。符号链接请用其指向的目标。选择项目并 **连接**。',
      'Todo Kanso 会建议含有前言文件的文件夹，或名字像 todos / tasks 的文件夹，并把 `.kanso/todos` 作为新文件夹建议。',
      '仓库可在已提交的 `.kanso/config.json` 里指定文件夹：`{ "todos": "agent/todos" }`。带它的仓库，或带“设置”里 **默认文件夹** 的仓库，会在列表顶部被建议连接。',
      '同一个文件还能设置 `prefix`（2–6 个大写字母或数字，以字母开头）和 `project`（建议创建的项目）。前缀作用于新待办（“设置 › 项目”里也是）；已有的保持原地址。',
      '含多个任务的文件会显示可转换。**作为列表使用** 按列表文件读取它；或让智能体拆分，并把原文件列进 `.kansoignore` 让 Todo Kanso 停止读取。',
      'todo.txt 也会显示在项目下；**导入** 为每个任务写一个文件并保留原文件。',
      '**让智能体来设置** 会让智能体找出你已有的清单并移入该文件夹。每条待办的详情会在 **文件** 下显示它的文件，并有 **打开**。',
    ]
  },
  {
    id: 'lists',
    title: '列表文件',
    lead: '许多小待办可以共用一个文件。在前言里加 `kanso: list`，每个复选框行就是一条待办：',
    code: LIST_EXAMPLE,
    items: [
      '小节决定状态：`## Backlog`、`## Ready`、`## Doing`、`## Review`、`## Done`。`[x]` 表示完成；其他标题和文字保持原样。',
      '在一行里，地址和标题之后可跟：`!high` `!med` `!low` 优先级 · `#label` · 链接 · `@review` 状态 · `key:value`（原样保留）。',
      '缩进的行是描述；缩进的复选框是子任务。描述下方缩进相同的 `Notes:` 行开始笔记。',
      '`done:2026-12-06` 在待办完成时写入；`created:` 若原来有则保留。',
      '编辑一条待办只重写它自己的行；新待办加到其小节末尾。智能体和其他日期都留在 Todo Kanso 里。',
      'Todo Kanso 几秒内读取改动过的文件；“刷新”立即读取。',
      '读不了的行会显示在列表顶部的条里，带 **打开**；在能重新读取前它们的待办保持原样。警告表示某行已读取，但可能不是你的本意。',
      '常见错误：`- [] ` 应为 `- [ ] `；`!urgent`（只有 `!high` `!med` `!low`）；`@done` 应为 `[x]`；给地址重新编号；删除已完成的行而非勾选它（会连带删掉该待办）。',
      '当一条待办内容超出单行，可在详情的 **文件** 下用 **移到独立文件**。',
      '并行给智能体干活时建议每条一个文件：两个分支往同一个小节加内容，合并时会冲突。',
    ]
  },
  {
    id: 'practice',
    title: '良好实践',
    items: [
      '一个智能体任务对应一条待办，并把预期结果写进描述：交接内容就是智能体能拿到的全部。',
      '和智能体谈论某条待办时，用它的地址。',
      '笔记用于随手记，待办用于要完成的工作。',
      '当一个项目的待办归属于仓库时，把项目连接到文件夹（标题栏的文件夹按钮，或“设置 › 项目 › 连接文件夹”）；智能体在那边做的修改几秒内就会显示。',
      '把待办标记为已完成前，先过一遍“审核中”。',
    ]
  },
  {
    id: 'agent-brief',
    title: '给你的智能体',
    lead: '把下面这段粘贴进 AGENTS.md、CLAUDE.md 或智能体的提示里。',
    items: []
  }
]

const ICONS: Record<string, string> = { expand: EXPAND_ICON, board: BOARD_ICON }
const text = (md: string): string => inline(md).replace(/\{(\w+)\}/g, (all, name: string) => (ICONS[name] ? `<span class="guide-icon">${ICONS[name]}</span>` : all))

/** One block per line, so a wrapped bullet hangs under its text. */
const codeHtml = (lines: readonly string[]): string =>
  `<pre class="guide-code"><code>${lines.map((l) => `<span class="gl${l.startsWith('- ') ? ' is-item' : ''}">${esc(l) || ' '}</span>`).join('')}</code></pre>`

function sectionHtml(s: Section, copied: Copied): string {
  const lead = s.lead ? `<p class="guide-lead">${text(s.lead)}</p>` : ''
  const code = s.code ? codeHtml(s.code) : ''
  const keys = s.keys
    ? `<ul class="guide-keys">${s.keys.map((k) => `<li><span class="guide-kbd">${k.keys.map((key) => `<kbd>${text(key)}</kbd>`).join('')}</span><span>${text(k.text)}</span></li>`).join('')}</ul>`
    : ''
  const items = s.items.length ? `<ul class="guide-list">${s.items.map((i) => `<li>${text(i)}</li>`).join('')}</ul>` : ''
  const after = s.after ? `<p class="guide-lead">${text(s.after)}</p>` : ''
  const brief =
    s.id === 'agent-brief'
      ? `<div class="guide-brief"><div class="guide-brief-bar"><span>markdown</span>${copyButton('copy-brief', 'text-btn guide-copy', '复制说明', `${COPY}Copy`, copied)}</div>${codeHtml(AGENT_BRIEF.trimEnd().split('\n'))}</div>`
      : ''
  return `<section class="guide-sec" id="g-${s.id}" aria-labelledby="g-${s.id}-h"><h2 class="guide-h" id="g-${s.id}-h">${s.title}</h2>${lead}${code}${keys}${items}${after}${brief}</section>`
}

/** `nav`: the page's way out (pageNavHtml); `copied`: the instructions' Copy feedback. */
export const guideHtml = (nav: string, copied: Copied): string =>
  `${nav}\n<h1 class="page-title">指南</h1>\n<div class="guide">${GUIDE_SECTIONS.map((s) => sectionHtml(s, copied)).join('')}</div>`
