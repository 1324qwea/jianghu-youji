# 第六步 GitHub 与网站部署

仓库保存代码，不保存运行数据库、成员照片或模型密钥。代码上传与网站上线是两个步骤。现有产品需要 Node.js 24 与可持久化的 SQLite 存储，不能直接部署到 GitHub Pages。

## 从 GitHub 部署到 Render

创建 Web Service，连接本仓库，分支选择 main，运行环境选择 Docker，Dockerfile 使用根目录 Dockerfile。

添加持久磁盘，挂载路径填写 /app/product/data。账号、图片、项目均在此目录中的 SQLite 数据库保存。必须使用支持持久磁盘的服务方案；没有持久磁盘时不要邀请用户存放正式素材。

环境变量设置 JH_SECURE_COOKIE=1，供平台的 HTTPS 地址使用。HOST 已在 Dockerfile 中设置为 0.0.0.0。健康检查路径为 /api/health。模型相关变量可暂不设置，先验证规则创作流程。

确认平台显示的费用后由账号所有者创建服务。部署成功后使用平台提供的 HTTPS 地址注册与体验；GitHub 仓库可以继续保持私有。自定义域名可在上线后添加，不是首次体验的必要条件。

## 自有服务器

使用 Dockerfile 构建镜像，并将宿主机数据卷挂载到 /app/product/data，通过 HTTPS 反向代理向外提供服务。HTTPS 环境设置 JH_SECURE_COOKIE=1。本地 HTTP 测试不设置该变量，否则浏览器不会发送安全 Cookie。

## 发布验证

先运行 npm test；部署后检查 /api/health。再使用两组账号验证注册、邀请码加入、投稿、审核、分镜生成、归档和下载。重启服务后核对数据仍然存在。

Dockerfile 已提供，尚未在本机执行镜像构建或在云平台部署；真实浏览器验收及模型联调状态以 04-测试与验收.md 为准。

参考：https://render.com/docs/web-services 与 https://render.com/docs/disks
