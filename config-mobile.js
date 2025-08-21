// 移动端专用配置文件
// 针对移动端浏览器优化，使用更稳定的代理服务

window.VOLCENGINE_CONFIG = {
  // 火山引擎 API 密钥
  accessKey: 'c2654a44-8350-4baf-a1cf-1052f6497554',
  secretKey: 'c2654a44-8350-4baf-a1cf-1052f6497554',
  
  // 移动端使用更稳定的代理服务
  apiEndpoint: 'https://thingproxy.freeboard.io/fetch/https://ark.cn-beijing.volces.com',
  
  // 移动端备选代理服务（按稳定性排序）
  fallbackEndpoints: [
    'https://api.allorigins.win/raw?url=https://ark.cn-beijing.volces.com',
    'https://thingproxy.freeboard.io/fetch/https://ark.cn-beijing.volces.com',
    'https://cors.bridged.cc/https://ark.cn-beijing.volces.com',
    'https://cors-anywhere.herokuapp.com/https://ark.cn-beijing.volces.com'
  ],
  
  // 图片生成模型配置（移动端优化）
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

// 移动端特殊优化
console.log('使用移动端优化配置');
