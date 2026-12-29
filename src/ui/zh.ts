// 简体中文化：在 DOM 落地处集中翻译文本节点与常见属性，不改渲染逻辑。
// 新增的英文会自动回退为英文（不会空白/破坏），维护时把新词补进 DICT 即可。
// 不从 .zh 目录读取；纯前端运行时翻译，不碰用户数据（可编辑区/输入框一律跳过）。

const DICT: Record<string, string> = {
  // 标题 / 页面
  'To-dos': '待办',
  'To-dos as files': '待办即文件',
  'Guide': '指南',
  'Settings': '设置',
  'Projects': '项目',
  'Project': '项目',
  'Notes': '笔记',
  'Basics': '基本',
  'Quick add': '快速添加',
  'Keys and gestures': '快捷键与手势',
  'Working with agents': '与智能体协作',
  'List files': '列表文件',
  'Good practice': '良好实践',
  'For your agent': '给你的智能体',
  'How it works': '工作原理',
  'How it works, and instructions for your agent.': '工作原理，以及给你的智能体的说明。',
  'Copy the instructions': '复制说明',

  // 通用操作
  'Add a to-do': '添加待办',
  'Add a label': '添加标签',
  'Add label': '添加标签',
  'Add a link': '添加链接',
  'Add a sub-issue': '添加子任务',
  'Add sub-issue': '添加子任务',
  'Add to a project': '添加到项目',
  'Agent': '智能体',
  'All sub-issues done': '所有子任务已完成',
  'All work': '所有工作',
  'All': '全部',
  'Active': '进行中',
  'Any priority': '任意优先级',
  'Auto': '自动',
  'Cancel': '取消',
  'Change colour': '更改颜色',
  'Click to edit': '点击编辑',
  'Close': '关闭',
  'Close (Esc)': '关闭（Esc）',
  'Colour': '颜色',
  'Connect': '连接',
  'Connected': '已连接',
  'Connect a folder': '连接文件夹',
  'Copy': '复制',
  'Copy prompt': '复制提示词',
  'Copy the markdown': '复制 Markdown',
  'Default folder': '默认文件夹',
  'Delete': '删除',
  'Delete all': '全部删除',
  'Delete the note': '删除笔记',
  'Delete to-do': '删除待办',
  'Detach': '取消关联',
  'Disconnect folder': '断开文件夹',
  'Dismiss': '忽略',
  'Drop here': '拖放到此处',
  'Each': '每个',
  'Enter folder path': '输入文件夹路径',
  'File': '文件',
  'Folder': '文件夹',
  'Folder path': '文件夹路径',
  'Follow workspace': '跟随工作区',
  'Get update': '获取更新',
  'Import': '导入',
  'Keep file': '保留文件',
  'Labels': '标签',
  'Let an agent set it up': '让智能体来设置',
  'Links': '链接',
  'Make sub-issue of': '设为子任务，属于',
  'Make sub-issue of…': '设为子任务，属于…',
  'Manage projects…': '管理项目…',
  'Move to its own file': '移到独立文件',
  'New project name': '新项目名称',
  'New project…': '新建项目…',
  'New note': '新建笔记',
  'New to-dos only; existing keep theirs': '仅影响新待办；已有的保持不变',
  'No agent on this yet.': '还没有智能体处理它。',
  'No project': '无项目',
  'No priority': '无优先级',
  'Note deleted': '笔记已删除',
  'Notes pane': '笔记面板',
  'Only': '仅',
  'Open': '打开',
  'Open a .md file': '打开 .md 文件',
  'Open details': '打开详情',
  'Open large': '放大打开',
  'Other folder…': '其他文件夹…',
  'Parent': '父任务',
  'Paste a link or owner/repo#123': '粘贴链接或 owner/repo#123',
  'Paste markdown, drop a .md file, or': '粘贴 Markdown、拖入 .md 文件，或',
  'Prefix': '前缀',
  'Prefix…': '前缀…',
  'Priority': '优先级',
  'Priority filter': '优先级筛选',
  'Project name': '项目名称',
  'Quick notes and .md files under the to-dos.': '待办下方的快速笔记和 .md 文件。',
  'Reconnect': '重新连接',
  'Release notes': '发行说明',
  'Reload from files': '从文件重新加载',
  'Reload the to-dos from connected folders': '从已连接的文件夹重新加载待办',
  'Remove link': '移除链接',
  'Rename': '重命名',
  'Repositories': '仓库',
  'Repository': '仓库',
  'Repo': '仓库',
  'Retry': '重试',
  'Search': '搜索',
  'Search (/)': '搜索（/）',
  'Search the to-dos.': '搜索待办。',
  'Status': '状态',
  'Sub-issues': '子任务',
  'Theme': '主题',
  'Title': '标题',
  'Turn into sub-issue': '转为子任务',
  'Undo': '撤销',
  'Unlink': '取消链接',
  'Use as list': '作为列表使用',
  'Use mine': '用我的',
  'Version': '版本',
  'Where sub-issues show in the list.': '子任务在列表中的显示位置。',
  'Workspace': '工作区',
  'Workspaces': '工作区',
  'Write in markdown…': '用 Markdown 编写…',
  'Your edit:': '你的修改：',
  'start a note': '开始记笔记',
  'the open repo': '打开的仓库',
  'Show notes': '显示笔记',
  'Hide notes': '隐藏笔记',
  'Notes pane': '笔记面板',
  'Back': '返回',
  'Board view': '看板视图',
  'List view': '列表视图',
  'Match Orca theme': '跟随 Orca 主题',
  'Always light': '始终浅色',
  'Light': '浅色',
  'Copy failed': '复制失败',
  'Prompt copied': '提示词已复制',
  'Up to date': '已是最新',
  'Check for updates': '检查更新',
  'Check again': '再次检查',
  'Try again': '重试',
  'No matches': '无匹配',
  'No open to-dos': '没有未完成的待办',
  'No past sessions here': '这里没有过去的会话',
  'No to-dos to pick': '没有可选的待办',
  'No workspace': '无工作区',
  'No workspaces open in Orca': 'Orca 中没有打开的工作区',
  'No linked repo': '无关联仓库',
  'No projects yet': '还没有项目',
  'Empty — new folder': '空 — 新文件夹',
  'Backlog is empty': '积压为空',
  'Nothing done yet': '还没有完成项',
  'Finished to-dos show up here.': '完成的待办会显示在这里。',
  'Nothing to do yet': '暂无待办',
  'Choose': '选择',
  'Choose a project': '选择项目',
  'Choose a project or create one with Enter.': '选择一个项目，或按 Enter 新建。',
  'Choose a repo': '选择仓库',
  'Choose a repo and a folder first.': '请先选择仓库和文件夹。',
  'Choose a repo first.': '请先选择仓库。',
  'Choose a repo first': '请先选择仓库',
  'Clear done': '清除已完成',
  'Clear filter': '清除筛选',
  'Untitled session': '未命名会话',
  'Link a past session': '关联过去的会话',
  'Send to a running agent': '发送给运行中的智能体',
  'Send to session': '发送到会话',
  'Send to agent': '发送给智能体',
  'Copy the conversion brief for an agent': '复制给智能体的转换说明',
  'Copy the to-do for an agent': '复制给智能体的待办',
  'Send the conversion brief to a running agent': '把转换说明发送给运行中的智能体',
  'Loading…': '加载中…',
  'No agents running': '无运行中的智能体',
  'List files': '列表文件',

  // 状态 / 优先级 / 智能体状态
  'High': '高',
  'Medium': '中',
  'Low': '低',
  'Backlog': '积压',
  'Ready': '就绪',
  'In progress': '进行中',
  'In review': '审核中',
  'Done': '已完成',
  'Completed': '已完成',
  'Created': '创建于',
  'Updated': '更新于',
  'Working': '工作中',
  'Blocked': '受阻',
  'Waiting for you': '等你处理',
  'Not running': '未运行',
  // 小写变体（图例 / sr-only 用 toLowerCase）
  'backlog': '积压',
  'ready': '就绪',
  'doing': '进行中',
  'review': '审核中',
  'done': '已完成',
  'in progress': '进行中',
  'in review': '审核中',
  'working': '工作中',
  'blocked': '受阻',
  'waiting for you': '等你处理',
  'idle': '未运行',

  // 提示 / 报错
  'Back and forward; Ctrl on Windows and Linux.': '后退 / 前进；Windows 与 Linux 用 Ctrl。',
  'Back to the list (Esc)': '返回列表（Esc）',
  'Back to the notes (Esc)': '返回笔记（Esc）',
  'Changed in the file while you were editing; your edit was not saved.': '文件在你编辑时被改动，你的修改未保存。',
  'Close the details, a page or the search.': '关闭详情、页面或搜索。',
  'Light or dark for this panel.': '此面板的浅色 / 深色。',
  'Names, colours, repos and folders.': '名称、颜色、仓库和文件夹。',
  "Keep this project's to-dos in a repo?": '把这个项目的待办放进仓库？',
  'Repos with this folder are offered to connect.': '含有该文件夹的仓库会被建议连接。',
  'Start and Send need a workspace Orca can list. You can still copy the to-do.': '“开始”和“发送”需要一个 Orca 能列出的工作区。你仍可复制待办。',
  'Opens Todo Kanso in Orca’s plugin directory': '在 Orca 插件目录中打开 Todo Kanso',
  'Opens the release on GitHub': '在 GitHub 上打开该发布',
  'Folder not found ·': '未找到文件夹 ·',
  'Could not connect the folder.': '无法连接文件夹。',
  'Could not list the past sessions.': '无法列出过去的会话。',
  'Could not list the running agents.': '无法列出运行中的智能体。',
  'Could not list the workspaces.': '无法列出工作区。',
  'Could not load the to-dos.': '无法加载待办。',
  'Could not scan the repo.': '无法扫描仓库。',
  'Could not copy the prompt.': '无法复制提示词。',
  'Couldn’t reach GitHub. Check your connection.': '无法连接 GitHub，请检查网络。',
  'GitHub couldn’t answer just now.': 'GitHub 暂时无响应。',
  'GitHub has no release of Todo Kanso yet.': 'Todo Kanso 在 GitHub 上还没有发布版本。',
  'GitHub took too long to answer.': 'GitHub 响应超时。',
  'GitHub’s answer was not a release Todo Kanso can read.': 'GitHub 返回的不是 Todo Kanso 能识别的发布。',
  'GitHub’s hourly limit for this network is used up': '该网络下 GitHub 每小时限额已用尽',
  'GitHub’s latest release is not a stable version.': 'GitHub 最新发布不是稳定版本。',
  'The change could not be saved.': '更改无法保存。',
  'The check couldn’t run.': '检查无法运行。',
  'The default folder could not be saved.': '默认文件夹无法保存。',
  'The prefix could not be saved.': '前缀无法保存。',
  'The setting could not be saved.': '设置无法保存。',
  'Enter the absolute path of an existing to-do folder. For WSL, use the real folder, not a symlink, e.g.': '输入一个已存在待办文件夹的绝对路径。WSL 请用真实文件夹而非符号链接，例如',
  'Update it in Orca under Settings › Plugins. Orca’s directory can list a release up to an hour after GitHub; a copy loaded from a folder or Git updates from its source.': '在 Orca 的“设置 › 插件”中更新。Orca 目录最多比 GitHub 晚一小时；从文件夹或 Git 加载的副本会从其源更新。'
}

const ST: Record<string, string> = {
  backlog: '积压', ready: '就绪', doing: '进行中', review: '审核中', done: '已完成',
  'in progress': '进行中', 'in review': '审核中'
}
const STATE: Record<string, string> = { Working: '工作中', Blocked: '受阻', 'Waiting for you': '等你处理', Done: '已完成', 'Not running': '未运行' }

const PATTERNS: ReadonlyArray<readonly [RegExp, (m: RegExpMatchArray) => string]> = [
  [/^just now$/, () => '刚刚'],
  [/^(\d+)m ago$/, (m) => `${m[1]} 分钟前`],
  [/^(\d+)h ago$/, (m) => `${m[1]} 小时前`],
  [/^(\d+)d ago$/, (m) => `${m[1]} 天前`],
  [/^(\d+) of (\d+) done(?: · (\d+)%)?$/, (m) => `${m[1]} / ${m[2]} 已完成${m[3] ? ` · ${m[3]}%` : ''}`],
  [/^(\d+) of (\d+) checklist items done$/, (m) => `清单 ${m[1]}/${m[2]} 已完成`],
  [/^(\d+) of (\d+) sub-issues done$/, (m) => `子任务 ${m[1]}/${m[2]} 已完成`],
  [/^ · (\d+) of (\d+)$/, (m) => ` · ${m[1]} / ${m[2]}`],
  [/^(\d+) (backlog|ready|in progress|in review|done)$/i, (m) => `${m[1]} ${ST[m[2].toLowerCase()] ?? m[2]}`],
  [/^(\d+) more in the details$/, (m) => `详情中还有 ${m[1]} 个`],
  [/^(\d+) open$/, (m) => `${m[1]} 个未完成`],
  [/^Remove label (.+)$/, (m) => `移除标签 ${m[1]}`],
  [/^Open (.+)$/, (m) => `打开 ${m[1]}`],
  [/^Rename (.+)$/, (m) => `重命名 ${m[1]}`],
  [/^Prefix for (.+)$/, (m) => `${m[1]} 的前缀`],
  [/^Colour for (.+)$/, (m) => `${m[1]} 的颜色`],
  [/^Project: (.+)$/, (m) => `项目：${m[1]}`],
  [/^Priority: (.+?) \(click to change\)$/, (m) => `优先级：${m[1]}（点击更改）`],
  [/^Sub-issue of (.+)$/, (m) => `${m[1]} 的子任务`],
  [/^Detach from (.+)$/, (m) => `从 ${m[1]} 取消关联`],
  [/^Unlink the (.+) session$/, (m) => `取消关联 ${m[1]} 会话`],
  [/^Back to (.+) \(Esc\)$/, (m) => `返回 ${m[1]}（Esc）`],
  [/^(Backlog|Ready|In progress|In review|Done): click to mark (ready|done)$/, (m) => `${ST[m[1].toLowerCase()] ?? m[1]}：点击标记为${m[2] === 'ready' ? '就绪' : '已完成'}`],
  [/^Don't offer (.+) again$/, (m) => `不再提供 ${m[1]}`],
  [/^Folder not found ·(.+)$/, (m) => `未找到文件夹 ·${m[1]}`],
  [/^(.+?) · (Working|Blocked|Waiting for you|Done|Not running)$/, (m) => `${m[1]} · ${STATE[m[2]] ?? m[2]}`]
]

/** 翻一段文本；保留首尾空白，逐级匹配：整词 → 模式。 */
export function tr(input: string): string {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(input)
  if (!m) return input
  const [, lead, core, trail] = m
  if (!core) return input
  const direct = DICT[core]
  if (direct !== undefined) return lead + direct + trail
  for (const [re, fn] of PATTERNS) {
    const mm = core.match(re)
    if (mm) return lead + fn(mm) + trail
  }
  return input
}

const ATTRS = ['title', 'aria-label', 'placeholder', 'alt', 'aria-valuetext']

/** 文本节点：跳过可编辑 / 输入 / 脚本区，避免污染用户数据。 */
function skipText(node: Node): boolean {
  let el: Element | null = node.nodeType === 1 ? (node as Element) : node.parentElement
  while (el) {
    const tag = el.tagName
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') return true
    if ((el as HTMLElement).isContentEditable) return true
    if (el.classList && (el.classList.contains('note-md') || el.classList.contains('md-body'))) return true
    el = el.parentElement
  }
  return false
}

/** 属性：仅跳过脚本/样式；输入框的 placeholder/title/aria-label 属 UI，应译（不碰 value）。 */
function skipAttr(el: Element): boolean {
  const tag = el.tagName
  return tag === 'SCRIPT' || tag === 'STYLE'
}

function doText(node: Text): void {
  const t = node.nodeValue
  if (!t || !/[A-Za-z]/.test(t) || /[\u4e00-\u9fff]/.test(t)) return
  if (skipText(node)) return
  const next = tr(t)
  if (next !== t) node.nodeValue = next
}

function doAttrs(el: Element): void {
  if (skipAttr(el)) return
  for (const name of ATTRS) {
    const v = el.getAttribute(name)
    if (!v || !/[A-Za-z]/.test(v) || /[\u4e00-\u9fff]/.test(v)) continue
    const next = tr(v)
    if (next !== v) el.setAttribute(name, next)
  }
}

/** 翻译一棵子树里的文本与属性。 */
export function translateTree(root: ParentNode): void {
  if (root.nodeType === 3) doText(root as Text)
  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT)
  let n: Node | null = walker.nextNode()
  while (n) { doText(n as Text); n = walker.nextNode() }
  if (root instanceof Element) doAttrs(root)
  if ('querySelectorAll' in root) root.querySelectorAll('*').forEach((el) => doAttrs(el))
}

function install(): void {
  const start = (): void => {
    translateTree(document.body)
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') { doText(r.target as Text); continue }
        if (r.type === 'attributes') { if (r.target instanceof Element) doAttrs(r.target); continue }
        r.addedNodes.forEach((node) => {
          if (node.nodeType === 3) doText(node as Text)
          else if (node.nodeType === 1) translateTree(node as Element)
        })
      }
    })
    mo.observe(document.body, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS
    })
  }
  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start, { once: true })
}

install()
