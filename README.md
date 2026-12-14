# OpenAA Nav

公开开发预览，依据 https://dev.openaa.com/openaa/nav.openaa.com/ 。GitHub Pages 从 main 根目录发布；域名 nav.openaa.com。

Nav 是新版 OpenAA UI Kit 首个试点。openaa-ui-kit/ 是固定版本原样副本，禁止本站修改。site.config.json、src/、data/、assets/ 为本站配置及业务代码。公共页首、页脚、图标、主题、分享、悬浮导航和 404 统一由 Kit 生成。原 openaa-ui 不改动。

升级：修改 ui-kit.lock.json 为批准的新版本及提交，npm run sync 整体替换包，npm run build 生成页面，npm run check:kit 和 npm run check 验证，提交生成文件并发布。不能在本站覆盖公共样式。当前预览不启用安装入口、不更改原家族名单；真实移动端及主题更换、部署验收待核查。导航资源未全部核实，保留 noindex。

