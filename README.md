# 💳 Simple Payment Test API

Uma API REST Simples e Educativa para simular o processamento de pagamentos. Desenvolvida para aprendizado de conceitos fundamentais como CRUD, Autenticação, Middlewares e Validação de dados.

## 🚀 Funcionalidades

- **Processamento de Pagamento**: Endpoint `POST` para criar transações.
- **Listagem de Histórico**: Endpoint `GET` para visualizar todos os pagamentos (em memória).
- **Busca por Parâmetro**: Filtragem por nome (`holderName`) via Query Params.
- **Estorno (Refund)**: Endpoint `PUT` para mudar o status de uma transação.
- **Cancelamento**: Endpoint `DELETE` para remover um registro.
- **Segurança**: Simulação de autenticação via header `x-api-key`.
- **Validação**: Verificação de limites de valor e integridade de dados (CVV).

## 🛠️ Tecnologias

- **Node.js**
- **Express.js**

## 📦 Como Instalar e Rodar

1.  **Clone o repositório** (ou copie os arquivos).
2.  **Instale as dependências**:
    ```bash
    npm install
    ```
3.  **Inicie o servidor**:
    ```bash
    node server.js
    ```
    *O servidor rodará em `http://localhost:3000`*

## 📖 Documentação da API

### Autenticação
Todas as rotas exigem o seguinte header:
- `x-api-key`: `seguranca-maxima-2026`

### Endpoints

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/v1/payments/process` | Cria um novo pagamento. |
| `GET` | `/api/v1/payments` | Lista todos os pagamentos. |
| `GET` | `/api/v1/payments/:id` | Busca um pagamento específico por ID. |
| `PUT` | `/api/v1/payments/:id/refund` | Estorna um pagamento. |
| `DELETE` | `/api/v1/payments/:id` | Remove um pagamento do histórico. |

## 🎓 Casos de Erro para Teste

- **CVV Inválido**: Use `000` para simular detecção de fraude.
- **Limite Excedido**: Tente valores acima de `10000`.
- **Erro Interno**: Envie `"forceError": true` no corpo da requisição.

---
Desenvolvido para fins educacionais. 🚀
