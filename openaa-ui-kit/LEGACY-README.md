# OpenAA UI
OpenAA 系列网站公共设计系统。版本 0.20.1。普通页面外框对齐主站：默认最大 560px，768px 起 760px，1024px 起 960px，1280px 起 1040px；正文与页首跟随外框。经典蓝外框定版（0.10.0）：全页一层底色 #fdfefe、主体透明、左右各 1px #1976d2 蓝线分界、无阴影，页首与页脚为 #f2f7fe 色带；超简白色带为 #f6f7f9（0.11.1）。各站须更新固定版本后重新构建才能生效。

适用站点：菜单与页脚的链接名单共 7 站，顺序与名称以 sites.json 为唯一来源：OpenAA、Go导航、EN英语、DMV题库、Tools工具、Box百宝箱、Number手机靓号。Domains域名馆同为家族成员、使用并跟版同步本仓库，但站长 2026-12-08 定：链接名单不列它——成员资格管跟版，名单管露链接，两者分开；各站（含域名馆本站）的页首四方格菜单与页脚家族行均不出现域名馆链接。其中 openaa.com 是独立站点，不属于本仓库：它只出现在家族名单里供各站菜单与页脚链接，本身不使用本仓库的任何 UI 资源，其页面与导航由它自己的后台管理，不得按本仓库规范改动它。使用公共框架（页首、页脚、页宽等成套资源）的是 Go、EN、DMV、Tools、Number、Domains 六站；Box 为部分接入（tokens、页首、返回顶部），版式与页脚为其自有；其内容为全宽应用，页首保持自有全宽设计、不对齐共享页首位置（站长 2026-12-07 定，登记为例外，不要再提议改它）；各组件的细节范围以各自条目为准。各站新加页面等改动，先以本仓库为准。往本仓库新加任何组件或资源，须先经站长同意。

加载顺序：tokens.css、layout.css、header.css、footer.css。页首位置为全系固定标准：内框随版心居中、桌面左右内边距 16px、最小高 56px、Logo 34px、右侧按钮 44px；≤760px 内边距 12px、Logo 32px，≤390px 内边距 10px，切换站点时 Logo、四格、分享三处不得跳动；各站页首内不得再套一层带边距的容器（如 .wrap），否则三处整体偏移（Go 地名/旅游曾因此偏移 16px，2026-12-07 已修复）。内页显式设置 html.oa-layout；使用 oa-* 类名，避免污染业务组件。sites.json 为站点顺序和名称的唯一来源。各框架在本地适配 HTML、Astro、React 组件，保留原有分享与安装逻辑。使用已核实原版 Logo。

发布采用固定提交版本同步至各站本地；不得在运行时跨站引用 CSS。主站不参与。Go 首页复用公共品牌、名单、图标和行为，但保留独立布局。详见 AGENTS.md。

Go 首页不得应用普通内页外框或按钮尺寸；构建时同步公共资源，保留原有悬浮布局。

返回顶部：适用 Go、EN、DMV、Tools、Number、Domains 六站，主站排除。构建时固定版本同步 floating-navigation.css/js；使用 oa-floating-navigation、oa-floating-button，滚动超过 600px 显示，返回上一页自 0.4.0 起由共享脚本自动生成（见下文），特殊底部避让保留。

顶部加载进度条：适用 Go、EN、DMV、Tools、Number 五站，主站排除（规格源自主站原版）。构建时固定版本同步 progress.css/js；使用 oa-progress、oa-progress-bar。点击同站链接触发，内条 5 秒缓动至 70%，落地不补满不淡出，10 秒兜底复位，pageshow 复位，prefers-reduced-motion 时禁用。DMV 为 Next 客户端导航，保留其 React 组件 NavProgress 的原生实现（行内样式防全局规则覆盖），规格与本条一致，不同步 progress.js。

版本 0.5.0 新增「导航套、控件套、内容套、反馈套」，能以主站现行规格为基准的均以主站为基准（按钮、输入框、提示条）；主站仍不参与同步。各站构建时固定版本同步，不得运行时跨站引用。

悬浮返回上一页：适用 Go、EN、DMV、Tools、Number、Domains 六站，主站排除。floating-navigation.js 自动生成（data-oa-go-back），与返回顶部同容器同规格（44px 圆钮）；有历史时 history.back()，无历史时回退到 body[data-oa-back-fallback] 或本站首页；站点根路径（/）不显示。各站不得再自写返回按钮；DMV 保留 React 适配实现（GlobalNavigationButtons），规格须与本条一致。特殊底部避让（如 DMV 模拟考试页）由各站以 --oa-floating-bottom 调整。

面包屑 oa-crumbs（navigation.css）：13px、灰字链接、› 分隔（CSS 生成，标记里不写分隔符）、当前页深色加粗（aria-current）。标记：<nav class="oa-crumbs"><a>上级</a><span aria-current="page">当前</span></nav>。文字返回链并入本组件，措辞统一为「返回 + 上级页名」不再单列。适用六站，Box 部分接入。

横向导航 oa-sitenav（navigation.css）：吸顶（top:57px）、白底、底部细线；链接 14px、灰字，选中态蓝字加粗 + 2px 蓝下划线（.on 或 aria-current="page"）；内层宽度跟随外框变量 --oa-page。规格源自 Go 内页现行款。

分类胶囊 oa-chips（navigation.css）：圆角 30px、1px 边 #cbd5e1、白底、14px、#475569；选中态品牌蓝实心白字（.on 或 aria-current="true"）；.oa-chips-scroll 为横滑不换行变体。规格源自 Tools 首页现行款。各站分类/筛选一律用本组件；工具页内部的功能标签页属业务控件，不在本套内。

二级分类栏 oa-subnav（subnav.css，0.9.0 收编）：栏目内二级导航条，卡片式容器（圆角 12px、浅底、1px 边）+ 胶囊项（圆角 8px、13px），选中态白底 + 轻阴影 + 深蓝加粗（.on 或 aria-current="page"）；不吸顶，横滑隐藏滚动条，≤640px 有收缩档。规格源自 Go nav 板块现行款（原 .sitenav.nav-categories），与一级 oa-sitenav 的下划线选中语言刻意区分、两层并排层级分明。各站栏目内二级导航一律用本组件，不得再自写。

关闭钮 oa-close（navigation.css）：44px 圆形触控区、× 图标（CSS mask）、弹窗内绝对定位右上 8px；父容器须 position:relative。

控件套（controls.css）：oa-btn 主按钮（品牌蓝、圆角 12px、14px、字重 800、最小高 44px，规格对齐主站现行主按钮）、oa-btn-secondary 次按钮、oa-btn-sm、oa-btn-block、oa-text-btn 文字按钮（清空/重置类统一用它）；oa-field 输入/下拉/多行（高 48px、圆角 12px、边 #e2e8f0、16px 字，规格对齐主站现行表单）、oa-search 搜索框（胶囊形、内嵌品牌蓝按钮）。

内容套（content.css）：oa-card 卡片（圆角 16px、1px 边、内边距 16px，含 oa-card-title/oa-card-desc）；oa-content 正文区（标题层级、正文 16px/1.9、文内链接品牌蓝、悬停下划线；0.17.0 起含文章组件 oa-article-meta/oa-lead/oa-toc/oa-faq/oa-sources/oa-related/oa-note），只作用于带 .oa-content 的容器，不全局污染；oa-empty 空状态。

反馈套（feedback.css + toast.js）：oa-toast 底部居中提示条（距底 80px、圆角 12px、#27272a 底白字、2.5 秒自动消失，规格对齐主站 StatusToast）；调用 window.OpenAAUI.toast(文字)。各站不得再用 alert 或自制提示条。

基准说明（0.4.0）：oa-btn、oa-field、oa-toast、oa-card、oa-chips 的取值已逐项对照主站现行样式（主按钮 rounded-xl 蓝 14px/800、表单 rounded-xl 边 slate-200、StatusToast 锌灰圆角 12px 距底 80px、列表卡 rounded-2xl 边 slate-100 p-4 shadow-sm、筛选胶囊 rounded-full 边 slate-200 选中实心蓝）。面包屑、横向导航、悬浮返回三项主站没有对应形态，沿用站长已确认的子站基准（Go 横向导航款、Tools 悬浮钮款）。

定版 0.5.0：oa-empty 兼作全站 404 版式（居中、最大宽 420px、蓝色眉题 oa-empty-eyebrow 14px/800、标题 24px/800、说明灰字、oa-empty-actions 按钮行），规格对齐主站 not-found 页；各站 404 只换中间块，页头页脚不动。layout.css 增加全局 polish：::selection 品牌蓝浅底、链接/按钮 :focus-visible 品牌蓝轮廓。至此组件套定版，各站按本站迁移清单一次性同步本版本，不得分轮跟版。

定版 0.6.0（2026-12-07 站长定，404 全系统一）：404 页改用 oa-404 版式（content.css），oa-empty 只留作一般空状态。oa-404 结构固定：品牌行（圆 Logo + OpenAA 字标，尺寸与 Go 首页相同：Logo clamp(56px,5vw,72px)、字标同高、字标字体为 Playfair Display 高对比衬线（站长 2026-12-07 指定样式，各站 404 页须加载 Google Fonts 的 Playfair Display 700，回退 Georgia/Times；颜色与 Go 首页品牌行一致：Open 为 #1769ff、AA 为 #202124、标语为 #70757a）；整块是链接，直达 https://openaa.com/）→ 标语「生活在美国，发现更多精彩」（15px 灰、宋体衬线）→ 大号 404（64px/800，不得大于字标抢眼）→ 说明「这个页面找不到了，可能已被移动或删除。」。404 数字与主按钮的蓝用 Go 首页蓝 #1a73e8（站长 2026-12-07 定；当时家族蓝还是 #2563eb，此二处曾是唯一例外，0.7.0 起全系品牌蓝统一为 #1a73e8，例外取消）。→ 三按钮胶囊行：「回首页」（主按钮，本站首页）/「GO 首页」（https://go.openaa.com/）/「OpenAA 主站」（https://openaa.com/），跨站按钮按家族惯例新窗口、同站同窗口。全系各站（含主站 openaa.com 以其自身技术实现同款正文、Box 以其自有代码实现同款正文）一律采用此正文，页头页脚各站照旧。同版附带：oa-btn-secondary 补全为可独立使用的完整按钮样式（此前只有颜色、单用会塌成普通文字）。

定版 0.7.0（2026-12-07 站长定，全系统一蓝）：全系品牌蓝由 #2563eb 改为 Go 首页蓝 #1a73e8，主站 openaa.com 一并在内。tokens.css 的 --oa-brand 改为 #1a73e8；各 CSS 里写死的旧蓝一并扫尾（#2563eb→#1a73e8、rgba(37,99,235→rgba(26,115,232、hover #1d4ed8→#1765cc、active #1e40af→#185abc）。各站同步本版时须同时清掉本站本地写死的 #2563eb 系颜色；主站以主题重映射 blue-600→#1a73e8 实现。Go 首页本身早已是 #1a73e8，不受影响。

定版 0.7.1（2026-12-07 站长定，面包屑间距）：navigation.css 的 .oa-crumbs 上边距由 0 改为 14px（margin:14px 0，与下边距对称）。此前面包屑紧贴其上方横向导航栏、几乎无留白（站长在 Go 指南文章页指出）；受影响的为面包屑上方是横栏的页面（Go 指南/地名/旅游、EN 文章等），在带内边距容器内的面包屑（Number 指南、Tools 工具页、域名详情）会同步多 14px，属预期。附带订正 0.6.0 条：oa-404 的大号 404 须用 h1 元素实现（各站校验可能要求每页恰好一个 h1，Tools 即因此挂过部署）。

定版 0.7.2（2026-12-07 站长定，404 改独立页）：除 openaa.com 主站外，其余七站（Go、EN、DMV、Tools、Box、Number、Domains）的 404 页改为独立页——不带各站页首、页脚、家族外框、顶部蓝条与悬浮按钮，页面纯白底、内容居中，只保留 oa-404 正文（品牌行→标语→404→说明→三按钮），显示尺寸与 0.6.0 规格完全一致、正文一字不改。0.6.0 条里「页头页脚各站照旧」对这七站自本版起作废；主站维持带壳版式不变。静态站参考模板见 templates/404.html；DMV 在 not-found 里以样式隐藏布局壳并解除外框，Box 把 catch-all 路由移出应用壳，各自实现同一效果。404 正文样式一律直接内联在页面里，不依赖外链样式表——外链样式表会被浏览器缓存旧版，404 样式恰是后加的，曾出现页面已更新、样式表还是旧缓存导致 404 裸奔（2026-12-07 Go 手机实测）。
定版 0.8.0（2026-12-08 站长定，链接名单不列域名馆）：sites.json 删除 Domains域名馆，菜单与页脚的链接名单由 8 站减为 7 站（OpenAA、Go导航、EN英语、DMV题库、Tools工具、Box百宝箱、Number手机靓号）。各站同步本版后，页首站点菜单与页脚家族行不再出现域名馆链接。域名馆仍是家族成员、跟版同步本仓库，其本站同步本版后菜单与页脚同样不含自身链接。主站 openaa.com 的家族链接在其后台导航数据里，另行删除域名馆一条，不经本仓库。
定版 0.8.1（2026-12-08）：仅订正 0.8.0 的说明措辞——域名馆不是「移出家族」，它是家族成员、跟版同步，只是链接名单不列它；同步文件内容与 0.8.0 完全一致，各站无需因本版重新钉版。
定版 0.9.0（2026-12-08，缺口收编 + 404 标准定版）：新增二级分类栏 oa-subnav（subnav.css，源自 Go nav 板块现行款）与阅读进度条 oa-readprogress（progress-reading.css/js，源自 Go 指南文章页现行内联款），均为纯新增文件，不改任何已有组件与取值；自测页在 tests/。同版按站长定版把 404 标准改为无壳独立版并退役带壳版：templates/404.html 为唯一标准（无页首/页脚/外框/悬浮按钮、纯白居中、样式全内联，补入各站现行实现共有的悬浮导航隐藏规则），content.css 里的 oa-404 外链组件样式整段删除——各站不得再把 404 套进带壳页面或依赖外链 404 样式（主站为既定例外，不使用本仓库、维持带壳）。各站同步本版后按本站轮次接入：Go 试点先行（指南文章页删内联 #progress 改引 oa-readprogress、nav 板块二级栏改 oa-subnav、404 按新模板复核），其余站随各自轮次推进。
定版 0.9.1（2026-12-08 站长定，外框衬底色改近白）：tokens.css 的 --oa-surround 由 #e2e8f0 改为 #fcfcfc——站长在桌面端实看后定：蓝灰衬底在宽屏上白柱两边过于显眼，改近白后仅靠统一阴影分界。仅此一处取值变更；#e2e8f0 在 controls.css（oa-field 边）、floating-navigation.css（悬浮按钮边）、navigation.css（chips 边）的边框用途保持原值，themes/theme.css 深色主题自有 --oa-surround:#0b1220 不在本版范围。各站同步本版并重新构建后生效，Go 先行。
定版 0.10.0（2026-12-08 站长定，经典蓝外框定版）：站长在 Go 站逐档实看后定版——底色只有一层、铺满全页，中间主体不填色（透明），看到的颜色就是底色透出来的；经典蓝底色 #fdfefe（浅白，带一丝蓝），页首与页脚为深一档的 #f2f7fe 实色带，主体左右各以 1px #1976d2 蓝线分界，取消沿用多年的外框阴影。实现：tokens.css 的 --oa-surround 改 #fdfefe 并新增 --oa-header-bg / --oa-footer-bg 两变量（经典蓝均 #f2f7fe），layout.css 主体改透明底 + 蓝线边 + 无阴影，footer.css 背景改走 --oa-footer-bg，themes/theme.css 超简白补 --oa-footer-bg:#fff（其底色仍为纯白，白色只属于超简白），themes/go-home.css 给 Go 首页经典蓝同色（--bg #fdfefe、页脚 .uft #f2f7fe）。节日模式下底色整页换节日色（既有节日规则不变）。Go 先行同步本版验收，其余各站随各自轮次跟版。
定版 0.11.1（2026-12-08 站长定，超简白色带）：超简白页首/页脚色带定为 #f6f7f9（极浅灰，与纯白底色有一档之差），themes/theme.css 的 minimal 规则补 --oa-header-bg / --oa-footer-bg 均为 #f6f7f9，themes/go-home.css 给 Go 首页超简白页脚同色；底色仍为纯白 #fff。
定版 0.11.2（2026-12-08 站长定，内容区不自带底色原则）：页面内容区与内容框一律不自带淡色底，页面只坐在主题底色上，内容框用纯白（浅色主题）加 --oa-border 边框显形；功能色除外（公告/警告提示框、表头底色、序号小方块、分区 accent 标签）。Go 已按此清完（指南米色内容底、导读框、问答框、摘要框、地名/旅游信息面板均已去除），各站接入或跟版时照此检查。
定版 0.12.0（2026-12-08 站长定，节日底色满页）：节日版底色取该节日首页的 wash 色满页铺（themes/theme.css 节日规则给 --oa-surround 赋值：春节 #ffe4cc、圣诞 #d8f4e5、元旦 #e6e8ff，与 go-home.css 各节日 --wash 同值），内页与首页同底；Go 首页节日版 body 底改为 var(--wash)（原径向 wash 光晕保留、向 wash 平色过渡）。深夜黑说明：ui 深夜黑只覆盖公共壳（页首/页脚/导航/底色/边框），各站正文本地字色未走令牌前，正文标题在深底上对比不足，深夜黑暂不作生产主题（站长 2026-12-08 定，先放着）。
回退 0.12.1（2026-12-08 站长实看后定）：节日 wash 满页平铺太重，站长要原来那种——0.12.0 的满页底色改动全部回退，节日版恢复原效果：首页 wash 只作顶部径向光晕、向下淡出到正常底色，内页不换底色（只页首节日渐变与金线）。
定版 0.13.0（2026-12-08 站长定，节日淡晕全站化）：把首页的 wash 手法搬到全站——节日版时每个页面（首页除外，其自有规则不变）顶部加一层与首页同形状的径向 wash 光晕（ellipse 85% 360px at 50% -80px，wash 色向透明淡出），下垫原底色 var(--oa-surround)；themes/theme.css 节日规则新增 --oa-wash（春节 #ffe4cc、圣诞 #d8f4e5、元旦 #e6e8ff，与 go-home.css 各节日 --wash 同值）与一条 :root[data-oa-festival]:not([data-oa-home]) 背景规则。要点：是顶部淡晕、向下淡出，不是平铺满页（0.12.0 平铺版已回退）。
定版 0.14.0（2026-12-08 站长定，节日挂饰全站化）：首页那对节日挂饰（body 伪元素 emoji：左 top:5px/left:3vw、右 top:96px/right:3vw、≤900px 隐藏右侧）搬进 themes/theme.css 作全站节日规则（首页除外，其自有规则不变）；节日规则新增 --oa-ornament（春节 🏮、圣诞 ❄、元旦 ✦）与 --oa-trim（金 #d6a348 / 红 #b53f39 / 金 #cf9d40），取值与 go-home.css 各节日 --ornament/--trim 同。Logo 旁问候语小挂饰仍为首页专属，不在此列。
定版 0.15.0（2026-12-08 站长定，节日底图与挂饰固定）：节日淡晕改走固定层——themes/theme.css 新增 :root[data-oa-festival]:before{position:fixed;inset:0;z-index:-1;pointer-events:none} 承载同一径向淡晕（全站含首页），内页 html 背景与首页节日 body 背景不再画淡晕（首页节日 body 改 transparent，底色由 html 底色+固定层呈现）；左右挂饰（内页与首页 go-home.css 两处）由 position:absolute 改 position:fixed，位置参数不变。效果：滚动时只有内容移动，淡晕与灯笼钉在屏幕上；纯 CSS 装饰，无新增请求、不产生可索引内容，SEO 与加载无影响。0.15.1 补：首页不加载 theme.css，固定淡晕层须在 go-home.css 内另备一份——[data-oa-home][data-oa-festival] 根元素按主题给底色（经典 #fdfefe / 超简白 #fff / 深夜黑 #101827，与首页 --bg 同值）、根 :before 承载同一固定淡晕层；首页节日 body 透明。深夜黑首页节日底色即 #101827。
定版 0.16.0（2026-12-08 站长采纳框架建议，首页接入共用主题）：Go 首页改为加载 themes/theme.css（build 注入，排在 go-home.css 前）；theme.css 的节日底色、固定淡晕层、左右挂饰三组规则取消 [data-oa-home] 排除，全站（含首页）只剩这一份实现，首页节日 body 透明规则也移入 theme.css；go-home.css 删除与之重复的底色/淡晕/挂饰规则与 --wash/--trim/--ornament 私有变量，相关引用改走 --oa-wash/--oa-trim/--oa-ornament，死变量 --wash-bg 移除。保留项：--accent（首页节日品牌红，与 --oa-fest 用途不同：文字 vs 色带底）与 --bg/--brand/--soft 等首页绘制变量——那是 Go 首页布局 CSS 与 go-home.css 之间的绘制接口，不是第二套主题系统。深夜黑下首页底色随之由 #101827 改为 ui 深色底 #0b1220（深夜黑搁置中）。
0.16.1（2026-12-09 站长令）：春节试看结束，config 恢复生产默认——底主题 classic、春节事件停用并改回真实窗口 2027-02-01 至 2027-02-21（圣诞/元旦维持停用与既定窗口）。
0.16.2（2026-12-09 全量检查清理）：删除死令牌 --oa-shadow（tokens.css 定义与 theme.css 两处覆盖均无任何规则引用，经典版无阴影靠 layout.css 的 box-shadow:none 落实，不靠此令牌）。
0.16.3（2026-12-09）：①预览首页 #sample 删除对已删令牌 --oa-shadow 的引用；②节日判定收成一处：theme.js 删除首页「节日当天按日历自动点火」的回退，data-oa-festival 只由 config 事件（或预览参数）决定，日历只供当天问候文案，首页与内页不再不一致。
0.16.4（2026-12-09 正文宽度标准）：新增令牌 --oa-article:960px 与 .oa-wrap-article 文章容器（EN 960 / Go 960 / Number 760 三站比选，取两主力文章站的 960 为全系文章阅读宽标准）；.oa-subnav 宽度改走正文模型（100% − 2×gutter、上限 --oa-content − 2×gutter），与 .oa-wrap 内容左右边缘对齐，不再自带 1016/24px 一套。
0.16.5（2026-12-09 修隐患）：scripts/actions.js 不再以 Object.freeze 整体替换 window.OpenAAUI（旧写法与 toast.js 互斥：谁先加载都把对方弄失效，Go 曾被迫在本站脚本里绕行）；改为 Object.assign 合并注册，加载顺序无关，toast 与菜单行为可共存。各站接入 ui 时不再需要各自绕行。

定版 0.11.0（2026-12-08 站长定，线条色统一）：全站所有细线与卡片/输入框边框在显示上统一为 #d5dce6，由单一令牌 --oa-border 供给（经典蓝与超简白同值；深夜黑为深色方案，自有 #39485e）。组件不得再写死浅色边框值，一律 var(--oa-border)：页首底线、页脚顶线、站内导航线、二级导航、标准卡片、输入框、搜索框、标签片、站点菜单、悬浮按钮均已收编。Go 首页 --line 同步 #d5dce6。
定版 0.19.0（2026-12-09 站长定，删除阅读进度条）：oa-readprogress 组件整套删除（progress-reading.css、progress-reading.js 与自测页 tests/reading-progress.html）——站长反馈它停在中间进度时看起来像页面一直在加载中。各站随各自下一次改动时去掉引用与标记，不单独为此发版；顶部加载条 oa-progress 不受影响、保留。（补记 0.18.0：oa-subnav 支持 button 项，新增三级页内跳转条 oa-jump。）
0.20.0（2026-12-09 修字色冲突）：content.css 的正文链接规则 .oa-content a 优先级高于 controls.css 的 .oa-btn（正文蓝字 #1a73e8 覆盖按钮白字），凡正文区内嵌的 <a class=oa-btn> 都变成蓝底蓝字看不见字（Number 62 篇指南的文末按钮实测中招）。正文链接与悬停下划线两条规则均加 :not(.oa-btn):not(.oa-btn-secondary) 排除按钮，按钮字色回归 controls.css 本值。各站升版后自动修复。
定版 0.17.0（2026-12-09 站长定，全系文章与通用格式标准）：总要求＝各站逐站改好后切换无大差别。只定影响切换感知的硬项；细节排版放宽（以组件默认值为准、站内自洽即可，不逐像素考核）；新提案先不进标准（上一篇/下一篇、tags、分页、文章封面字段与 figure/blockquote/table 正文样式）。①content.css 的 oa-content 按五站比选修订：正文 16px/1.9、段距 14px、h1 28px、h2 21px 带品牌蓝左边条、h3 17px、列表项距 7px；新增文章组件 oa-article-meta（元信息行：分类 · 发布日期 · 更新日期）、oa-lead（无底色导语，一篇只许一个）、oa-toc（目录）、oa-faq（details 问答手风琴）、oa-sources（来源行）、oa-related（相关阅读）、oa-note（提示框）。②文章字段口径：slug、title、description、category、publishedAt、updatedAt 为必备字段；双日期同步进 JSON-LD 的 datePublished/dateModified；JSON-LD Article 字段集为 headline/description/inLanguage/datePublished/dateModified/articleSection/author/publisher/mainEntityOfPage，作者口径为 Organization。③页面标题格式全系统一「页面标题｜OpenAA 站名」（全角竖线、品牌在尾、站名用各站定名），废除 ASCII 竖线与连字符两种写法。④meta theme-color 与 manifest theme_color 统一 #1a73e8；pwa/manifest.template.json 的 theme_color 由旧蓝 #2563eb 改为 #1a73e8（标准源头订正）。⑤列表卡以 oa-card 为唯一标准，提示以 oa-toast 为唯一实现，各站本地变体在各自轮次回收。试点 Go 先行，其余站随各自轮次推进。Box 不大改（站长 2026-12-09 定：照搬其它站的应用，整站保持现状，其页首例外与整站差异均不回收）；DMV 页脚专属介绍块保留（同日站长确认）。

0.20.1（2026-12-12）：订正版本及页首手机断点说明；次按钮默认边框改用 --oa-border（保留交互色）；404 标题采用全角竖线与品牌后缀；深夜黑仍仅预览，不启用生产。
