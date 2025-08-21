// Vercel Serverless Function - 火山引擎API代理
// 用于解决CORS问题和保护API密钥

export default async function handler(req, res) {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 只允许POST请求
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { path, ...requestBody } = req.body;
    
    if (!path) {
      res.status(400).json({ error: 'Missing path parameter' });
      return;
    }

    // 火山引擎API配置
    const VOLCENGINE_API = 'https://ark.cn-beijing.volces.com';
    const ACCESS_KEY = 'c2654a44-8350-4baf-a1cf-1052f6497554';
    const SECRET_KEY = 'c2654a44-8350-4baf-a1cf-1052f6497554';

    // 构建请求URL
    const url = `${VOLCENGINE_API}${path}`;

    // 转发请求到火山引擎
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ACCESS_KEY}`,
        'X-Volc-Secret': SECRET_KEY
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    // 返回响应
    res.status(response.status).json(data);

  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
