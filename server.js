const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

// Banco de dados em memória (um simples array)
const payments = [];

// Chave de API para simular autenticação
const VALID_API_KEY = 'seguranca-maxima-2026';

// Middleware de Autenticação Simulator
const authMiddleware = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    
    // Deixamos a rota "/" pública para testes básicos
    if (req.path === '/' || req.path === '/api/v1/health') {
        return next();
    }

    if (!apiKey || apiKey !== VALID_API_KEY) {
        return res.status(401).json({
            success: false,
            message: 'Erro (401): Não autorizado. Header x-api-key ausente ou inválido.',
            error_code: 'UNAUTHORIZED'
        });
    }
    next();
};

app.use(authMiddleware);

// Middleware para capturar erros de JSON malformado
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Erro: JSON malformado no corpo da requisição.',
            error_code: 'MALFORMED_JSON'
        });
    }
    next();
});

// Endpoint: Listar todos os pagamentos (GET)
// Suporta filtro: ?holderName=Nome
app.get('/api/v1/payments', (req, res) => {
    const { holderName } = req.query;
    
    let filteredPayments = payments;
    
    if (holderName) {
        filteredPayments = payments.filter(p => 
            p.holderName.toLowerCase().includes(holderName.toLowerCase())
        );
    }

    return res.status(200).json({
        success: true,
        count: filteredPayments.length,
        filters: { holderName: holderName || 'nenhum' },
        data: filteredPayments
    });
});

// NOVO: Buscar um único pagamento pelo ID (GET)
// Usa Parâmetro de Rota (:id)
app.get('/api/v1/payments/:id', (req, res) => {
    const { id } = req.params;
    const payment = payments.find(p => p.id === id);

    if (!payment) {
        return res.status(404).json({
            success: false,
            message: `Erro (404): Pagamento com ID ${id} não encontrado.`,
            error_code: 'NOT_FOUND'
        });
    }

    return res.status(200).json({
        success: true,
        data: payment
    });
});

// NOVO: Estornar um pagamento (PUT)
// Usa Parâmetro de Rota (:id)
app.put('/api/v1/payments/:id/refund', (req, res) => {
    const { id } = req.params;
    const payment = payments.find(p => p.id === id);

    if (!payment) {
        return res.status(404).json({
            success: false,
            message: `Erro (404): Pagamento com ID ${id} não encontrado.`,
            error_code: 'NOT_FOUND'
        });
    }

    if (payment.status === 'REFUNDED') {
        return res.status(400).json({
            success: false,
            message: 'Este pagamento já foi estornado anteriormente.',
            error_code: 'ALREADY_REFUNDED'
        });
    }

    payment.status = 'REFUNDED';
    payment.refundedAt = new Date().toISOString();

    return res.status(200).json({
        success: true,
        message: 'Pagamento estornado com sucesso!',
        data: payment
    });
});

// NOVO: Excluir um pagamento (DELETE)
app.delete('/api/v1/payments/:id', (req, res) => {
    const { id } = req.params;
    const index = payments.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Erro (404): Pagamento não encontrado para exclusão.',
            error_code: 'NOT_FOUND'
        });
    }

    const deletedPayment = payments.splice(index, 1);

    return res.status(200).json({
        success: true,
        message: 'Pagamento removido do histórico.',
        deletedId: id
    });
});

// Rota de processamento de pagamento (POST)
app.post('/api/v1/payments/process', (req, res) => {
    const { amount, cardNumber, cvv, holderName, forceError } = req.body;

    // Simulação de erro interno (500)
    if (forceError === true) {
        console.error('Simulando erro interno do servidor (500)...');
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor simulado.',
            error_code: 'INTERNAL_SERVER_ERROR'
        });
    }

    // Lógica Avançada: Simulação de cartão roubado (CVV 000)
    if (cvv === '000') {
        return res.status(403).json({
            success: false,
            message: 'Pagamento Negado: Cartão suspeito ou bloqueado.',
            error_code: 'FRAUD_DETECTED'
        });
    }

    // Validações de Segurança (Final Level)
    if (!amount || typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Erro (400): O valor ("amount") deve ser um número maior que zero.',
            error_code: 'INVALID_AMOUNT'
        });
    }

    if (amount > 10000) {
        return res.status(400).json({
            success: false,
            message: 'Erro (400): Limite excedido! O valor máximo por transação é R$ 10.000.',
            error_code: 'LIMIT_EXCEEDED'
        });
    }

    if (!cardNumber || typeof cardNumber !== 'string' || cardNumber.length < 16) {
        return res.status(400).json({
            success: false,
            message: 'Erro (400): O número do cartão deve ter pelo menos 16 dígitos.',
            error_code: 'INVALID_CARD'
        });
    }

    if (!cvv || (cvv.length !== 3 && cvv.length !== 4)) {
        return res.status(400).json({
            success: false,
            message: 'Erro (400): O CVV deve ter 3 ou 4 dígitos.',
            error_code: 'INVALID_CVV'
        });
    }

    // Criando o objeto do pagamento
    const newPayment = {
        id: 'PAY-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        transaction_id: 'TXN-' + Date.now(),
        amount,
        holderName,
        status: 'SUCCESS',
        timestamp: new Date().toISOString()
    };

    // Salvando no nosso "banco de dados" em memória
    payments.push(newPayment);

    console.log(`Pagamento de R$${amount} registrado com sucesso para ${holderName}.`);

    return res.status(200).json({
        success: true,
        message: 'Pagamento bem sucedido',
        data: newPayment
    });
});

// Endpoint de saúde da API
app.get('/api/v1/health', (req, res) => {
    res.json({ status: 'OK', uptime: process.uptime() });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'A rota solicitada não existe.',
        error_code: 'RESOURCE_NOT_FOUND',
        path: req.originalUrl
    });
});

app.get('/', (req, res) => {
    res.send('API Avançada de Pagamentos online! Use x-api-key: minha-chave-secreta-123 nos headers.');
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
