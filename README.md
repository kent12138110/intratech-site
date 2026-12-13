# IntraTech 网站（静态复刻版）

复刻自 https://www.intratechinfra.com/ （原站由 Framer 搭建）。纯 HTML + CSS + 少量原生 JS，无需构建工具。

## 页面
| 文件 | 对应原站路径 |
|---|---|
| index.html | / |
| data-center-sourcing.html | /data-center-sourcing |
| procurement.html | /procurement |
| deployment.html | /deployment |
| operations.html | /operations |
| it-recycling.html | /it-recycling |
| inquiry.html | /inquiry（询价表单） |

## 本地预览
直接双击 index.html，或在本目录运行：`python3 -m http.server 8000`，然后打开 http://localhost:8000

## 样式
- 字体：IBM Plex Sans（Google Fonts）
- 主色 #2c75b5，正文深色 #080d12，次要文字 #626a72，浅底 #f5f7f9
- 全部设计变量在 assets/style.css 顶部 :root 中，改一处全站生效
- 已做手机端适配（汉堡菜单、单列布局）

## 询价表单
inquiry.html 中 `<form data-endpoint="">`：
- 留空：提交时打开访客的邮件客户端，自动填好内容发到 kent@intratechinfra.com
- 填入表单服务地址（如 Formspree / Basin / 自己的 API）：用 fetch POST 提交，页面内显示成功提示
- 已带防垃圾提交的隐藏字段（honeypot）

## 部署
任意静态托管均可：Vercel、Netlify、Cloudflare Pages、GitHub Pages、阿里云 OSS 等，把整个文件夹上传即可。
如需去掉 URL 中的 .html，可在托管平台开启 "clean URLs"。
