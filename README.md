# 💳 Simple Payment Test API

Uma API REST Simples e Educativa para simular o processamento de pagamentos. Desenvolvida para aprendizado de conceitos fundamentais como CRUD, Autenticação, Middlewares e Validação de dados.

## 🚀 Funcionalidades

- **Dashboard Moderno**: Interface web completa para gerenciar pagamentos no navegador.
- **Processamento de Pagamento**: Formulário interativo com validações em tempo real.
- **Listagem de Histórico**: Tabela dinâmica com atualização automática.
- **Ações Rápidas**: Botões para **Estorno** e **Exclusão** direto na interface.
- **Gerenciamento de Auth**: Campo para configurar a API Key na própria página.
- **Feedback Visual**: Notificações (toasts) e indicadores de status do servidor.
- **Segurança & Validação**: Verificação de limites e integridade de dados.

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

4.  **Acesse no Navegador**:
    Abra o seu navegador e acesse: [http://localhost:3000](http://localhost:3000)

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
