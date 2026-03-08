const https = require('https');
const fs = require('fs');

const token = fs.readFileSync('/home/tars/.openclaw/workspace/credentials/vercel_token.txt', 'utf8').trim();

const payload = JSON.stringify({
  name: 'zagentlabs',
  gitSource: {
    type: 'github',
    repo: 'melvinzell/zagentlabs-landing',
    repoId: '887851984',
    ref: 'main'
  }
});

const options = {
  hostname: 'api.vercel.com',
  path: '/v13/deployments',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Content-Length': payload.length
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const result = JSON.parse(data);
      console.log(JSON.stringify(result, null, 2));
    } catch (e) {
      console.log(data);
    }
  });
});

req.on('error', e => console.error('Error:', e));
req.write(payload);
req.end();
