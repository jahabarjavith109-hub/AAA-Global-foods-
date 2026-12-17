const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/enquiries',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  }
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('STATUS:', res.statusCode);
    console.log('RESPONSE:', data);
  });
});

const payload = JSON.stringify({
  enquiryType: 'general',
  companyName: 'Test Co',
  contactName: 'Test User',
  email: 'test@test.com',
  phone: '+65 8910 3786',
  country: 'SG',
  message: 'Test message',
  consent: true
});

req.write(payload);
req.end();