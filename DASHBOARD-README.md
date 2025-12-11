# 🔐 Sistema de Login e Dashboard - Barbershop Premium

## 📋 Visão Geral

Sistema completo de autenticação e painel administrativo para gerenciamento da barbearia.

---

## 📁 Arquivos Criados

```
barbershop/
├── login.html          # Página de login
├── dashboard.html      # Painel administrativo
└── dashboard.js        # Lógica do dashboard
```

---

## 🎯 Funcionalidades

### 🔑 **Sistema de Login**

#### Features:
- ✅ Design premium preto e dourado
- ✅ Autenticação com usuário e senha
- ✅ Toggle de visibilidade da senha
- ✅ Opção "Lembrar-me"
- ✅ Validação de campos
- ✅ Mensagens de erro
- ✅ Loading animado
- ✅ Redirecionamento automático
- ✅ Proteção contra acesso sem login

#### Credenciais de Teste:
```
Usuário: admin
Senha: admin123
```

---

### 📊 **Dashboard Administrativo**

#### 1. **Cards de Estatísticas**

**Faturamento Mensal**
- Valor total do mês
- Comparação com mês anterior
- Percentual de crescimento

**Agendamentos Hoje**
- Total de agendamentos do dia
- Quantidade confirmada
- Status em tempo real

**Total de Clientes**
- Base total de clientes
- Novos clientes no mês
- Taxa de crescimento

**Aguardando Confirmação**
- Agendamentos pendentes
- Alerta de atenção

---

#### 2. **Painel de Agendamentos**

**Tabela Completa com:**
- ⏰ Horário do agendamento
- 👤 Nome do cliente
- ✂️ Serviço contratado
- 👨‍🦰 Barbeiro responsável
- 💰 Valor do serviço
- 📋 Status (Confirmado/Pendente)
- 🎛️ Ações (Visualizar/Cancelar)

**Filtros:**
- Todos os agendamentos
- Apenas confirmados
- Apenas pendentes

**Dados de Exemplo (12 agendamentos):**
```javascript
09:00 - Carlos Silva - Corte Clássico - R$ 50,00
09:30 - João Pedro - Barba & Bigode - R$ 40,00
10:00 - Lucas Martins - Estilo Executivo - R$ 120,00
... (mais 9 agendamentos)
```

---

#### 3. **Gráfico de Faturamento**

**Chart.js - Linha**
- 📈 Faturamento dos últimos 30 dias
- 📊 Visualização dia a dia
- 💡 Tooltip interativo
- 🎨 Design elegante preto e dourado

**Métricas Adicionais:**
- Ticket Médio: R$ 75,00
- Total de Atendimentos: 187

---

#### 4. **Top 5 Clientes Frequentes**

**Ranking dos Melhores Clientes:**

```
🥇 1º - Carlos Silva
   28 visitas | R$ 1.680,00

🥈 2º - João Pedro Oliveira
   24 visitas | R$ 1.440,00

🥉 3º - Lucas Martins
   22 visitas | R$ 1.760,00

🏅 4º - Rafael Souza
   20 visitas | R$ 1.200,00

🏅 5º - André Lima Santos
   18 visitas | R$ 1.440,00
```

---

## 🎨 Design

### Paleta de Cores:
```css
--primary-black: #0a0a0a      /* Fundo principal */
--black-light: #1a1a1a        /* Cards e painéis */
--accent-gold: #d4af37        /* Destaque dourado */
--text-gray: #b0b0b0          /* Texto secundário */
```

### Tipografia:
- **Display**: Playfair Display (títulos)
- **Body**: Barlow (textos)

### Animações:
- Fade in ao carregar
- Hover effects
- Loading spinner
- Transições suaves

---

## 🔒 Sistema de Autenticação

### Como Funciona:

1. **Login:**
```javascript
// Usuário faz login
sessionStorage.setItem('barbershop_user', JSON.stringify(userData));

// Se marcou "Lembrar-me"
localStorage.setItem('barbershop_user', JSON.stringify(userData));
```

2. **Verificação:**
```javascript
// Dashboard verifica se está logado
const user = sessionStorage.getItem('barbershop_user');
if (!user) {
    window.location.href = 'login.html';
}
```

3. **Logout:**
```javascript
// Remove dados da sessão
sessionStorage.removeItem('barbershop_user');
localStorage.removeItem('barbershop_user');
window.location.href = 'login.html';
```

---

## 💻 Como Usar

### 1. **Estrutura de Arquivos**

Coloque os arquivos na mesma pasta:
```
seu-projeto/
├── login.html
├── dashboard.html
├── dashboard.js
└── index.html (página principal)
```

### 2. **Testar Localmente**

**Abra direto no navegador:**
```
file:///C:/seu-caminho/login.html
```

**Ou use um servidor local:**
```bash
# Python
python -m http.server 8000

# PHP
php -S localhost:8000

# Node (http-server)
npx http-server -p 8000
```

### 3. **Fazer Login**

1. Acesse `login.html`
2. Use as credenciais de teste:
   - Usuário: `admin`
   - Senha: `admin123`
3. Click em "Entrar"
4. Será redirecionado para `dashboard.html`

---

## 🛠️ Personalização

### Mudar Credenciais:

**Em `login.html`, linha ~203:**
```javascript
if (username === 'admin' && password === 'admin123') {
    // Sucesso
}
```

**Altere para:**
```javascript
if (username === 'SEU_USUARIO' && password === 'SUA_SENHA') {
    // Sucesso
}
```

---

### Adicionar Novos Agendamentos:

**Em `dashboard.js`, linha ~45:**
```javascript
const mockBookings = [
    {
        id: 13,
        time: '17:00',
        client: 'Seu Cliente',
        service: 'Corte Clássico',
        barber: 'Seu Barbeiro',
        value: 50.00,
        status: 'confirmed'
    },
    // ... mais agendamentos
];
```

---

### Adicionar Novos Clientes Top 5:

**Em `dashboard.js`, linha ~106:**
```javascript
const mockTopClients = [
    {
        rank: 1,
        name: 'Seu Cliente',
        visits: 30,
        totalSpent: 1800.00
    },
    // ... mais clientes
];
```

---

## 🔗 Integração com Backend

### Fase Atual: Frontend Mock Data
```javascript
// Dados simulados
const mockBookings = [...];
const mockTopClients = [...];
```

### Próxima Fase: Backend Real

**API Endpoints Sugeridos:**

```javascript
// Login
POST /api/login
Body: { username, password }
Response: { token, user }

// Obter agendamentos
GET /api/bookings?date=2024-12-08
Response: [ { id, time, client, ... } ]

// Obter top clientes
GET /api/clients/top?limit=5
Response: [ { rank, name, visits, ... } ]

// Obter faturamento
GET /api/revenue?month=12&year=2024
Response: { total, daily: [...] }
```

**Substituir Mock por API:**

```javascript
// ANTES (Mock)
function loadBookings() {
    const bookings = mockBookings;
    // ...
}

// DEPOIS (API)
async function loadBookings() {
    const response = await fetch('/api/bookings');
    const bookings = await response.json();
    // ...
}
```

---

## 📱 Responsividade

### Desktop (> 768px)
- Sidebar fixa à esquerda
- Grid de 4 colunas para stats
- Tabela completa
- Gráfico em 70% da largura

### Tablet (768px)
- Sidebar colapsável
- Grid de 2 colunas
- Tabela scrollável

### Mobile (< 576px)
- Sidebar off-canvas
- Grid de 1 coluna
- Cards empilhados
- Tabela responsiva

---

## 🎯 Próximas Implementações

### Funcionalidades Sugeridas:

**Autenticação:**
- [ ] Múltiplos níveis de acesso (admin, gerente, barbeiro)
- [ ] Recuperação de senha
- [ ] 2FA (autenticação de dois fatores)
- [ ] Expiração de sessão

**Dashboard:**
- [ ] Adicionar novo agendamento
- [ ] Editar agendamento existente
- [ ] Enviar notificações (SMS/Email)
- [ ] Exportar relatórios (PDF/Excel)
- [ ] Calendário visual
- [ ] Filtro por barbeiro
- [ ] Filtro por data/período

**Clientes:**
- [ ] Cadastro completo
- [ ] Histórico de serviços
- [ ] Programa de fidelidade
- [ ] Aniversariantes do mês

**Financeiro:**
- [ ] Despesas
- [ ] Comissões
- [ ] Fluxo de caixa
- [ ] Formas de pagamento

---

## 🐛 Troubleshooting

### Problema: Não redireciona após login

**Causa:** JavaScript desabilitado ou erro no console

**Solução:**
1. Abra DevTools (F12)
2. Vá para Console
3. Veja se há erros
4. Certifique-se que JavaScript está habilitado

---

### Problema: Dashboard não carrega dados

**Causa:** Arquivos não estão na mesma pasta

**Solução:**
1. Verifique se `dashboard.js` está no mesmo diretório
2. Veja o Console (F12) para erros
3. Certifique-se que Chart.js foi carregado

---

### Problema: Gráfico não aparece

**Causa:** Chart.js não carregou do CDN

**Solução:**
1. Verifique conexão com internet
2. Tente outro CDN
3. Baixe Chart.js localmente

---

## 📊 Dados de Exemplo

### Total de Registros:
- 12 agendamentos do dia
- 5 top clientes
- 30 dias de faturamento
- 187 clientes totais
- R$ 14.025,00 faturamento mensal

### Status dos Agendamentos:
- ✅ 8 Confirmados
- ⏳ 4 Pendentes

---

## 🔐 Segurança

### Implementado:
- ✅ Validação de campos
- ✅ Verificação de autenticação
- ✅ Proteção de rotas
- ✅ Logout seguro
- ✅ Session/Local storage

### A Implementar (Backend):
- [ ] Hash de senhas (bcrypt)
- [ ] JWT tokens
- [ ] HTTPS obrigatório
- [ ] Rate limiting
- [ ] CSRF protection
- [ ] SQL injection prevention

---

## 📚 Tecnologias Utilizadas

- **HTML5** - Estrutura
- **CSS3** - Estilização
- **JavaScript ES6+** - Lógica
- **Bootstrap 5.3.2** - Framework CSS
- **Font Awesome 6.5.1** - Ícones
- **Chart.js** - Gráficos
- **Google Fonts** - Tipografia

---

## 💡 Dicas

1. **Sempre teste em modo anônimo** para simular novo usuário
2. **Use localStorage** apenas para "Lembrar-me"
3. **Limpe dados** ao fazer alterações importantes
4. **Valide no backend** mesmo tendo validação frontend
5. **Faça backup** dos dados antes de atualizações

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este README
2. Consulte o código comentado
3. Veja o console do navegador (F12)
4. Teste com dados de exemplo

---

## 🎉 Pronto Para Usar!

Seu sistema de login e dashboard está completo e funcional!

**Próximo passo:** Integrar com backend PHP para dados reais.

**Quer que eu crie o backend?** Posso fazer uma API completa em PHP! 🚀

---

**Desenvolvido com ❤️ para Barbershop Premium**
