// 教学示例：一个最小的 Node API
const http = require('node:http');

const recipes = [
  { id: 1, name: '番茄炒蛋' },
  { id: 2, name: '可乐鸡翅' }
];

http.createServer((req, res) => {
  if (req.url === '/api/recipes') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(recipes));
    return;
  }
  res.writeHead(404);
  res.end();
}).listen(8080);
