# OpenAA UI Kit

新版独立公共 UI 工具包，试点版 0.1.2。基于原 openaa-ui 0.20.1 固定提交 62f20ba4fe8965b36d630c849f47e44c20d94cea，已原样导入已知核心 CSS、模板、脚本、图标、品牌及主题资源，原仓库未修改。原仓库完整目录清单尚未取得，不能声称全仓镜像。原规范见 LEGACY-README.md / LEGACY-AGENTS.md。

## 使用原则

将本仓库的版本快照整体复制到站点 /openaa-ui-kit/，不在子站修改包内文件、不覆盖公共组件 CSS。站点配置、业务模板、数据及业务 JS 保持在包外。使用固定 Git commit，升级后重新构建、测试并部署；同一接口兼容版本可整体替换。源码、测试及 CI 文件不需要作为公开网页入口；不存放密钥。Nav 是唯一试点，原有站点维持旧版。

## 调用方式

1. 将 kit/site.config.example.json 复制到站点根目录 site.config.json，填写 siteId、siteName、label、home、kitBase。禁止修改包内示例。
2. 业务 HTML 使用 html.oa-layout，页面中放置四个标记 OA:HEAD、OA:HEADER、OA:FOOTER、OA:SCRIPTS，示例见 kit/page.example.html。
3. Node 构建时 import { renderShell, render404 } from './openaa-ui-kit/kit/render.mjs'。renderShell(业务模板, 本站配置) 返回完整静态 HTML，render404(配置) 返回统一独立 404；无需浏览器加载模板，不依赖跨站 CSS/JS。
4. 发布输出保留 /openaa-ui-kit/ 公共资源路径。本地共享模板、图标、菜单、分享、页脚、主题及悬浮脚本由 Kit 提供。当前 sites.json 保留原名单，Nav 是否加入全系名单单独确认。公共安装入口统一生成，由公共安装脚本管理显示；真正 PWA 仍需本站配置 manifest 等条件。
5. npm test 检查接口，实际浏览器、移动端、分享、安装及主题仍须验收。试点阶段不承诺跨大版本无条件替换。

KIT-VERSION 为新版版本号；VERSION 为导入的旧版基线。更新只在此仓库进行；不得修改旧仓库。兼容性破坏须提供迁移说明。

## 公共页脚强制规范（V0.1.1，2026-12-13 站长确认）

除独立 404 等已规定例外外，公共页脚固定三行。第一行固定四项，顺序不可改：关于本站（本站 /about/）、隐私政策（本站 /privacy/）、联系与反馈（https://go.openaa.com/feedback/?site=本站 siteId，跨站新窗口）、添加到桌面（公共 data-install 安装入口）。安装入口始终生成，由公共脚本按安装状态控制可见性；不支持原生安装提示时显示公共浏览器操作指引，不代表已经支持离线 PWA。第二行只读取 sites.json，当前站点按名单加粗；第三行版权年份自动更新及站名。子站不得通过 footerLinks、install 或本地样式覆盖、增删、调序或另设反馈地址；旧配置字段不再参与渲染。新建站必须编写真实的关于本站与隐私政策，不能复制空白占位内容。旧 /feedback/ 可保留兼容入口，须指向统一反馈页面。更新必须在 Kit 源仓库进行，子站只整包同步并重新构建。原 openaa-ui 不修改。

## 横向导航溢出规则（V0.1.2，站长确认）

分类胶囊 oa-chips-scroll、吸顶分类 oa-chips-bar、二级分类 oa-subnav-in、三级跳转 oa-jump 统一适配：768px 起自动换行，所有项目可见可点击；767px 以下保持单行触摸横滑。宽屏不得依赖隐藏滚动条或站点自行覆盖公共样式。一级站内导航 oa-sitenav-in 同样遵循此规则。保留既有颜色、选中状态及吸顶属性。公共 CSS/JS 以内容哈希生成版本参数，避免新 HTML 使用旧缓存。子站整包同步，不在子站修改公共文件。
