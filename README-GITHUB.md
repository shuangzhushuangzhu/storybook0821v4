# AI绘本工坊 🎨

一个基于火山引擎AI的儿童绘本生成工具，可以自动生成故事文本和配图。

## ✨ 功能特点

- 🤖 基于火山引擎AI自动生成故事内容
- 🎨 智能生成儿童绘本风格插画
- 📱 响应式设计，支持手机和电脑
- 🔊 支持文本朗读功能
- 🎯 简单易用的界面设计

## 🚀 快速开始

### 在线体验

访问部署好的应用：[你的GitHub Pages链接]

### 本地运行

1. 克隆仓库
```bash
git clone https://github.com/your-username/ai-picturebook.git
cd ai-picturebook
```

2. 启动本地服务器
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx serve .
```

3. 访问 http://localhost:8000

## 📖 使用说明

1. 在输入框中输入故事主题或关键字
2. 点击"生成绘本"按钮
3. 等待AI生成故事内容和配图
4. 使用左右箭头浏览绘本页面
5. 点击喇叭图标可以朗读当前页面

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **AI服务**: 火山引擎 (文本生成 + 图像生成)
- **部署**: GitHub Pages

## 📝 配置说明

主要配置文件：`config-github.js`

```javascript
window.VOLCENGINE_CONFIG = {
  accessKey: 'your-access-key',
  apiEndpoint: 'https://ark.cn-beijing.volces.com',
  // ... 其他配置
};
```

## 🔧 自定义

你可以根据需要修改以下配置：

- **图片生成参数**: 修改 `imageConfig` 中的参数
- **文本生成参数**: 修改 `textConfig` 中的参数
- **负面提示词**: 修改 `negative_prompt` 来控制图片内容

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📞 联系方式

如有问题，请通过GitHub Issues联系。

---

**注意**: 这是一个演示项目，API密钥已配置为测试用途。生产环境请使用自己的API密钥。
