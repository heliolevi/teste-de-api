// Estado Global
let apiKey = localStorage.getItem('api_key') || 'seguranca-maxima-2026';

// Elementos do DOM
const paymentForm = document.getElementById('payment-form');
const paymentsList = document.getElementById('payments-list');
const refreshBtn = document.getElementById('refresh-btn');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');
const serverStatus = document.getElementById('server-status');
const emptyState = document.getElementById('empty-state');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    apiKeyInput.value = apiKey;
    fetchPayments();
    checkHealth();
});

// Funções de API
async function fetchPayments() {
    try {
        const response = await fetch('/api/v1/payments', {
            headers: { 'x-api-key': apiKey }
        });

        const result = await response.json();

        if (response.ok) {
            renderPayments(result.data);
        } else {
            showToast(result.message || 'Erro ao carregar pagamentos', 'error');
        }
    } catch (error) {
        showToast('Erro de conexão com o servidor', 'error');
    }
}

async function checkHealth() {
    try {
        const response = await fetch('/api/v1/health');
        if (response.ok) {
            serverStatus.textContent = 'Servidor Online';
            serverStatus.previousElementSibling.style.backgroundColor = 'var(--success)';
        } else {
            serverStatus.textContent = 'Servidor com Problemas';
            serverStatus.previousElementSibling.style.backgroundColor = 'var(--warning)';
        }
    } catch (error) {
        serverStatus.textContent = 'Servidor Offline';
        serverStatus.previousElementSibling.style.backgroundColor = 'var(--error)';
    }
}

// Renderização
function renderPayments(payments) {
    paymentsList.innerHTML = '';
    
    if (!payments || payments.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    payments.reverse().forEach(payment => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><code>${payment.id}</code></td>
            <td>${payment.holderName}</td>
            <td>R$ ${payment.amount.toFixed(2)}</td>
            <td>
                <span class="status-badge ${payment.status === 'REFUNDED' ? 'status-refunded' : 'status-success'}">
                    ${payment.status}
                </span>
            </td>
            <td>
                <button class="btn-sm btn-refund" onclick="refundPayment('${payment.id}')" ${payment.status === 'REFUNDED' ? 'disabled' : ''}>💸 Estornar</button>
                <button class="btn-sm btn-delete" onclick="deletePayment('${payment.id}')">🗑️</button>
            </td>
        `;
        paymentsList.appendChild(tr);
    });
}

// Ações
paymentForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        holderName: document.getElementById('holderName').value,
        cardNumber: document.getElementById('cardNumber').value,
        amount: parseFloat(document.getElementById('amount').value),
        cvv: document.getElementById('cvv').value,
        forceError: document.getElementById('forceError').checked
    };

    try {
        showToast('Processando...', 'info');
        const response = await fetch('/api/v1/payments/process', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showToast('Pagamento bem sucedido!', 'success');
            paymentForm.reset();
            fetchPayments();
        } else {
            showToast(result.message || 'Erro no pagamento', 'error');
        }
    } catch (error) {
        showToast('Erro de conexão', 'error');
    }
});

async function refundPayment(id) {
    try {
        const response = await fetch(`/api/v1/payments/${id}/refund`, {
            method: 'PUT',
            headers: { 'x-api-key': apiKey }
        });

        const result = await response.json();
        if (response.ok) {
            showToast('Pagamento estornado!', 'success');
            fetchPayments();
        } else {
            showToast(result.message, 'error');
        }
    } catch (error) {
        showToast('Erro ao estornar', 'error');
    }
}

async function deletePayment(id) {
    if (!confirm('Deseja realmente excluir este pagamento do histórico?')) return;

    try {
        const response = await fetch(`/api/v1/payments/${id}`, {
            method: 'DELETE',
            headers: { 'x-api-key': apiKey }
        });

        if (response.ok) {
            showToast('Pagamento removido', 'success');
            fetchPayments();
        } else {
            const result = await response.json();
            showToast(result.message, 'error');
        }
    } catch (error) {
        showToast('Erro ao excluir', 'error');
    }
}

// Configurações
saveKeyBtn.addEventListener('click', () => {
    apiKey = apiKeyInput.value;
    localStorage.setItem('api_key', apiKey);
    showToast('Chave atualizada localmente!', 'success');
    fetchPayments();
});

refreshBtn.addEventListener('click', fetchPayments);

// Utils
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toast.className = `toast ${type}`;
    toastMessage.textContent = message;
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 4000);
}
