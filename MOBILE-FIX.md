# 移动端问题修复指南 📱

## 问题描述

在手机上访问GitHub Pages部署的应用时，无法正常调用火山引擎API服务。

## 解决方案

### 方案1：使用移动端专用配置（已实现）

应用现在会自动检测设备类型：
- **移动设备**：使用 `config-mobile.js`，优先使用更稳定的代理服务
- **桌面设备**：使用 `config-github.js`，使用标准代理服务

### 方案2：手动测试连接

1. 在手机上访问：`https://your-username.github.io/your-repo/mobile-test.html`
2. 点击各个测试按钮，查看哪个代理服务在移动端可用
3. 根据测试结果，手动修改配置文件

### 方案3：使用Vercel部署（推荐）

如果移动端问题持续存在，建议使用Vercel部署：

1. 在 [Vercel](https://vercel.com) 上导入GitHub仓库
2. Vercel会自动部署并提供HTTPS支持
3. 移动端访问Vercel部署的版本通常更稳定

## 移动端优化特性

### 自动设备检测
```javascript
// 自动检测移动设备并加载相应配置
if (isMobile()) {
    // 加载移动端配置
    document.write('<script src="config-mobile.js"><\/script>');
} else {
    // 加载桌面端配置
    document.write('<script src="config-github.js"><\/script>');
}
```

### 故障转移机制
```javascript
// 当第一个代理服务失败时，自动尝试其他服务
const fallbackEndpoints = [
    'https://thingproxy.freeboard.io/fetch/https://ark.cn-beijing.volces.com',
    'https://api.allorigins.win/raw?url=https://ark.cn-beijing.volces.com',
    'https://cors.bridged.cc/https://ark.cn-beijing.volces.com'
];
```

### 移动端专用代理服务
- **ThingProxy**: 移动端兼容性较好
- **AllOrigins**: 稳定性较高
- **CORS Bridge**: 备用方案

## 测试步骤

1. **基础测试**：
   - 在手机上访问主应用
   - 输入测试主题（如"小猫去太空探险"）
   - 点击"生成绘本"按钮

2. **详细测试**：
   - 访问 `mobile-test.html` 页面
   - 查看设备信息
   - 测试各个代理服务
   - 验证API连接

3. **浏览器测试**：
   - 尝试不同的移动端浏览器
   - iOS Safari、Android Chrome、微信内置浏览器等

## 常见问题

### Q: 移动端仍然无法访问
A: 尝试以下步骤：
1. 清除浏览器缓存
2. 使用无痕模式访问
3. 尝试不同的移动端浏览器
4. 检查网络连接

### Q: 移动端加载很慢
A: 这是正常现象，因为：
1. 移动端网络通常较慢
2. 需要经过代理服务转发
3. AI生成需要一定时间

### Q: 某些手机无法访问
A: 可能是浏览器兼容性问题：
1. 更新到最新版本的浏览器
2. 尝试使用Chrome或Safari
3. 检查是否启用了JavaScript

## 技术细节

### 移动端检测
```javascript
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
```

### 代理服务优先级
1. ThingProxy (移动端优先)
2. AllOrigins (备用)
3. CORS Bridge (备用)
4. CORS Anywhere (最后备选)

### 错误处理
- 自动重试机制
- 降级到本地占位图
- 详细的错误日志

---

**如果问题仍然存在，请使用Vercel部署方案，它提供更好的移动端支持。**
