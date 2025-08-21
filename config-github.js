// 火山引擎 API 配置文件 - GitHub Pages 部署版本
// 支持多端访问，包含多个代理服务备选方案

// 检测是否为移动设备
function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// 选择最适合的API端点
function getApiEndpoint() {
  const mobile = isMobile();
  
  // 移动端优先使用更稳定的代理服务
  if (mobile) {
    // 移动端备选方案
    const mobileEndpoints = [
      'https://api.allorigins.win/raw?url=https://ark.cn-beijing.volces.com',
      'https://cors-anywhere.herokuapp.com/https://ark.cn-beijing.volces.com',
      'https://thingproxy.freeboard.io/fetch/https://ark.cn-beijing.volces.com'
    ];
    return mobileEndpoints[0]; // 使用第一个作为默认
  } else {
    // 桌面端使用cors-anywhere
    return 'https://cors-anywhere.herokuapp.com/https://ark.cn-beijing.volces.com';
  }
}

window.VOLCENGINE_CONFIG = {
  // 火山引擎 API 密钥
  accessKey: 'c2654a44-8350-4baf-a1cf-1052f6497554',
  secretKey: 'c2654a44-8350-4baf-a1cf-1052f6497554',
  
  // 动态选择API端点
  apiEndpoint: getApiEndpoint(),
  
  // 备选代理服务列表（用于故障转移）
  fallbackEndpoints: [
    'https://api.allorigins.win/raw?url=https://ark.cn-beijing.volces.com',
    'https://cors-anywhere.herokuapp.com/https://ark.cn-beijing.volces.com',
    'https://thingproxy.freeboard.io/fetch/https://ark.cn-beijing.volces.com',
    'https://cors.bridged.cc/https://ark.cn-beijing.volces.com'
  ],
  
  // 图片生成模型配置
  imageModel: 'doubao-seedream-3-0-t2i-250415',
  imageConfig: {
    width: 1024,
    height: 1024,
    guidance_scale: 7.5,
    num_inference_steps: 20,
    watermark: false,
    negative_prompt: '恐怖，暴力，成人内容，低质量，模糊，不适合儿童，黑暗，血腥'
  },
  
  // 文本生成模型配置
  textModel: 'doubao-seed-1-6-250615',
  textConfig: {
    max_tokens: 200,
    temperature: 0.7,
    top_p: 0.9
  }
};

// 移动端特殊处理
if (isMobile()) {
  console.log('检测到移动设备，使用移动端优化配置');
  // 可以在这里添加移动端特定的配置
}
