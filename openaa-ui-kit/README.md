# OpenAA UI Kit

新版独立公共 UI 工具包，试点版 0.1.0。基于原 openaa-ui 0.20.1 固定提交 62f20ba4fe8965b36d630c849f47e44c20d94cea，已原样导入已知核心 CSS、模板、脚本、图标、品牌及主题资源，原仓库未修改。原仓库完整目录清单尚未取得，不能声称全仓镜像。原规范见 LEGACY-README.md / LEGACY-AGENTS.md。

## 使用原则

将本仓库的版本快照整体复制到站点 /openaa-ui-kit/，不在子站修改包内文件、不覆盖公共组件 CSS。站点配置、业务模板、数据及业务 JS 保持在包外。使用固定 Git commit，升级后重新构建、测试并部署；同一接口兼容版本可整体替换。源码、测试及 CI 文件不需要作为公开网页入口；不存放密钥。Nav 是唯一试点，原有站点维持旧版。

## 调用方式

1. 将 kit/site.config.example.json 复制到站点根目录 site.config.json，填写 siteId、siteName、label、home、kitBase 和实际存在的 footerLinks。禁止修改包内示例。
2. 业务 HTML 使用 html.oa-layout，页面中放置四个标记 OA:HEAD、OA:HEADER、OA:FOOTER、OA:SCRIPTS，示例见 kit/page.example.html。
3. Node 构建时 import { renderShell, render404 } from './openaa-ui-kit/kit/render.mjs'。renderShell(业务模板, 本站配置) 返回完整静态 HTML，render404(配置) 返回统一独立 404；无需浏览器加载模板，不依赖跨站 CSS/JS。
4. 发布输出保留 /openaa-ui-kit/ 公共资源路径。本地共享模板、图标、菜单、分享、页脚、主题及悬浮脚本由 Kit 提供。当前 sites.json 保留原名单，Nav 是否加入全系名单单独确认。公共安装脚本已同步，是否显示入口由 install 配置决定；真正 PWA 仍需本站配置 manifest 等条件。
5. npm test 检查接口，实际浏览器、移动端、分享、安装及主题仍须验收。试点阶段不承诺跨大版本无条件替换。

KIT-VERSION 为新版版本号；VERSION 为导入的旧版基线。更新只在此仓库进行；不得修改旧仓库。兼容性破坏须提供迁移说明。
