const https = require('https');

const urls = [
  'https://ibb.co/d4d62n73',
  'https://ibb.co/9m0Fk6ZJ',
  'https://ibb.co/0y17pmss',
  'https://ibb.co/t6CMxg5',
  'https://ibb.co/6JtyYdCd'
];

urls.forEach(url => {
  https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const match = data.match(/<meta property="og:image" content="([^"]+)"/);
      if (match) {
        console.log(`${url} -> ${match[1]}`);
      } else {
        console.log(`${url} -> NO MATCH`);
      }
    });
  });
});
