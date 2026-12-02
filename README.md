# YYX科技静态官网

纯静态页面，不需要 PHP、数据库、构建工具或第三方前端库。

## 下载地址

默认下载 `./downloads/2.exe`。运行仓库根目录的 `build_2.bat` 后，新版程序会自动复制到该路径。

使用自己的文件直链时，编辑 `site-config.js`：

```js
window.YYX_SITE_CONFIG = {
  downloadUrl: "https://你的文件直链/2.exe",
  version: "2.0"
};
```

不要把仅供后台使用的数据库密码、令牌或服务器配置上传到静态官网。

## 虚拟主机部署

将本目录中的文件和子目录上传到网站根目录。若放在子目录，页面使用相对资源路径，不需要更改资源地址。

## GitHub Pages 部署

仓库已提供 `.github/workflows/pages.yml`。将代码推送到 `main` 后，GitHub Actions 会自动发布官网。在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。
