// encode-svg-to-uri.js
const fs = require('fs');
let svg = fs.readFileSync('template_main.svg', 'utf8')
  .replace(/\r?\n|\s{2,}/g, ' ')   // 改行と余分な空白を削除
  .replace(/"/g, `'`);            // ダブルクォート→シングルクォート
const uri = encodeURIComponent(svg);
console.log(`data:image/svg+xml;charset=UTF-8,${uri}`);
