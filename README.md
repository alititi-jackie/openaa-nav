# OpenAA Nav

正式公开运营，持续开发及更新，依据 https://dev.openaa.com/openaa/nav.openaa.com/ 。GitHub Pages 从 main 根目录发布；域名 nav.openaa.com。

Nav 使用原有 OpenAA UI（openaa-ui），固定版本由 ui.lock.json 管理，公共资源同步至 assets/openaa-ui/，本站不修改同步文件。src/ui-shell.mjs 仅适配公共模板；Nav 专用布局、搜索、资料、定位和离线功能继续由本站维护。保持现有页面结构和交互，原公共仓库及其它站点不改动。

升级：更新已批准的固定版本，执行 npm run sync、npm run check:ui、npm run build、npm run check。静态发布须包含本地公共资源与新生成页面及 Service Worker。旧 UI Kit 文件暂留作迁移兼容，不再用于新生成页面；新版本通过实际显示及离线验收后清除旧副本。

## 本地资料管理（NAV-006）

安装 Node.js 22，克隆仓库后执行 `npm install`、`npm run editor`，用浏览器打开 `local-output/nav-editor.html`，导入 `data/resources.json`。工具完全离线，支持新增、编辑、删除、上下箭头排序、状态、品牌、JSON/Excel 导入导出和原始备份。导出 resources.json 后核对 Git diff，再替换仓库文件并运行 `npm run build`、`npm run check`，仅经有权限人员提交。Excel 的 `_original_json` 列保留未知字段，不要删除或修改已有 ID；数组/链接使用 JSON。重复候选只报告，不自动合并。品牌配置 `data/brands.json`，新增品牌需更新配置并重新生成离线工具。核实标记必须提供来源和日期，不自动推定已核实。每周链接检查通过 Actions 生成报告，不删除或阻止发布。运行 `npm run check:links` 可本地生成报告。`local-output/` 不提交、不发布。管理器不是在线后台，无账号、无 GitHub Token，不直接操作生产数据。

## 主动定位与地区边界
地区建议仅在用户点击定位并授权后执行，坐标仅在浏览器内使用，不上传、不持久化。采用 us-atlas 3.0.1（ISC）及 topojson-client 3.1.0（ISC），由构建期转换美国人口普查局 2017 年简化行政区边界，生成 /api/region-boundaries.json；来源：https://github.com/topojson/us-atlas 与 https://www.census.gov/geographies/mapping-files/time-series/geo/carto-boundary-file.2017.html 。原始普查资料为美国政府公开数据。仅用于粗略建议州或纽约市，不是当前精确行政界线；识别失败、权限拒绝、精度过低时保留手动选择。确认建议前不改地区，地点距离须另行核实坐标。

## PWA（NAV-009）
构建生成 manifest、安装图标、离线提示与版本化 Service Worker。图标由原公共 Logo 转换尺寸，不改公共组件。只预缓存公开导航与必要静态资源，网络优先，失败回退缓存；不缓存查询词 URL、第三方内容、登录页面或私密响应。旧版本待新版本成功安装后清理；不强制接管仍打开的旧页面。真实安装、离线及升级仍须手机和桌面验收。
