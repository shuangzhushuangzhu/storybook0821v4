# AI绘本工坊 - 部署指南

## 快速部署到GitHub Pages

### 步骤1：上传代码到GitHub

1. 在GitHub上创建一个新的仓库
2. 将整个项目文件夹上传到仓库
3. 确保以下文件已包含：
   - `index.html`
   - `app.js`
   - `config-github.js`
   - `styles.css`

### 步骤2：启用GitHub Pages

1. 在仓库设置中找到 "Pages" 选项
2. 选择 "Deploy from a branch"
3. 选择 `main` 分支作为源
4. 点击 "Save"

### 步骤3：激活代理服务

由于浏览器CORS限制，首次使用前需要激活代理服务：

1. 访问 https://cors-anywhere.herokuapp.com/corsdemo
2. 点击 "Request temporary access to the demo server"
3. 等待激活完成

### 步骤4：访问应用

GitHub Pages会生成一个URL，类似：
`https://your-username.github.io/your-repo-name`

## 高级部署方案

如果你需要更稳定的服务，可以考虑：

### 方案A：Vercel部署

1. 在 [Vercel](https://vercel.com) 上导入你的GitHub仓库
2. Vercel会自动部署并提供一个域名
3. 编辑 `config-github.js`，将 `apiEndpoint` 改为你的Vercel域名

### 方案B：Netlify部署

1. 在 [Netlify](https://netlify.com) 上导入你的GitHub仓库
2. 获得一个自定义域名
3. 同样需要更新配置文件中的 `apiEndpoint`

## 方案三：Vercel完整部署（最推荐）

1. 将整个项目上传到GitHub
2. 在Vercel上导入仓库
3. Vercel会自动识别并部署前端和API函数
4. 获得一个完整的域名，如：`https://your-app.vercel.app`

## 注意事项

1. **API密钥安全**：当前配置中的API密钥是公开的，仅用于测试。生产环境建议使用环境变量。
2. **CORS问题**：如果遇到跨域问题，请使用Vercel代理方案。
3. **API限制**：火山引擎API有调用频率限制，请注意使用量。

## 故障排除

### 通用问题

1. **图片生成失败**：检查API密钥是否正确，网络连接是否正常
2. **文本生成失败**：确认火山引擎服务是否正常
3. **CORS错误**：使用Vercel代理方案或检查代理服务状态

### 移动端特殊问题

1. **移动端无法访问**：
   - 访问 `mobile-test.html` 页面进行连接测试
   - 检查移动端浏览器是否支持CORS
   - 尝试使用不同的代理服务

2. **移动端加载缓慢**：
   - 应用已针对移动端优化，使用更稳定的代理服务
   - 如果仍然缓慢，可以尝试使用Vercel部署方案

3. **移动端浏览器兼容性**：
   - 支持iOS Safari、Android Chrome等主流浏览器
   - 如果遇到兼容性问题，请使用最新版本的浏览器

### 测试工具

使用 `mobile-test.html` 页面可以：
- 检测设备类型和浏览器信息
- 测试各种代理服务的连接性
- 验证火山引擎API的连接状态
- 查看详细的错误日志

## 自定义配置

你可以根据需要修改以下配置：

- `imageConfig`：调整图片生成参数
- `textConfig`：调整文本生成参数
- `negative_prompt`：设置图片生成的负面提示词
