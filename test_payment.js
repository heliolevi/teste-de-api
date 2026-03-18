const http = require('http');

const data = JSON.stringify({
    amount: 150.00,
    cardNumber: '1234567812345678',
    cvv: '123',
    holderName: 'Hélio Levi'
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/v1/payments/process',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
};

const req = http.request(options, (res) => {
    let responseBody = '';

    res.on('data', (chunk) => {
        responseBody += chunk;
    });

    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        console.log('Response:', JSON.parse(responseBody));
        process.exit(0);
    });
});

req.on('error', (error) => {
    console.error('Erro na requisição:', error);
    process.exit(1);
});

req.write(data);
req.end();
