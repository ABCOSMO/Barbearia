# 💈 Barbershop Premium - Sistema de Gestão

![Status](https://img.shields.io/badge/Status-Concluído-success)
![Versão](https://img.shields.io/badge/Versão-1.0.0-blue)
![Licença](https://img.shields.io/badge/Licença-MIT-green)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-purple)

Sistema completo de gestão para barbearias desenvolvido com HTML, CSS, JavaScript e Bootstrap. Painel administrativo moderno com design preto e dourado elegante.

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação](#-instalação)
- [Como Usar](#-como-usar)
- [Páginas do Sistema](#-páginas-do-sistema)
- [Dados Mockados](#-dados-mockados)
- [Personalização](#-personalização)
- [Segurança](#-segurança)
- [Roadmap](#-roadmap)
- [FAQ](#-faq)
- [Licença](#-licença)

---

## 🎯 Visão Geral

O **Barbershop Premium** é um sistema completo de gestão desenvolvido especificamente para barbearias modernas. Com interface intuitiva e design elegante, o sistema oferece todas as ferramentas necessárias para gerenciar agendamentos, clientes, serviços, finanças e muito mais.

### ✨ Destaques

- 🎨 **Design Premium** - Interface preto e dourado elegante
- 📱 **100% Responsivo** - Funciona perfeitamente em todos os dispositivos
- ⚡ **Performance** - Carregamento rápido e navegação fluida
- 🔒 **Seguro** - Sistema de autenticação e proteção de dados
- 📊 **Gráficos Interativos** - Visualização de dados com Chart.js
- 🎭 **Animações Suaves** - Experiência de usuário agradável
- 💾 **Dados Mockados** - Pronto para testes sem backend

---

## 🚀 Funcionalidades

### 🔐 Autenticação
- Sistema de login com validação
- Opção "Lembrar-me"
- Proteção de rotas
- Sessão persistente
- Toggle de visibilidade de senha

### 📊 Dashboard
- 4 cards de estatísticas principais
- Gráfico de faturamento (30 dias)
- Top 5 clientes frequentes
- Tabela de agendamentos do dia
- Métricas em tempo real

### 📅 Agendamentos
- Painel de próximos 10 atendimentos
- Atualização automática a cada 30 segundos
- Sistema de tolerância de 15 minutos
- Horários vagos do dia
- Filtros (Todos/Confirmados/Pendentes)
- Status visual por cores
- Modal com detalhes completos

### 👥 Clientes
- Listagem completa de clientes
- Busca por nome, telefone ou email
- Filtros (Todos/VIP/Ativos/Novos)
- CRUD completo
- Badge VIP para clientes frequentes (10+ visitas)
- Histórico de visitas e gastos

### ✂️ Serviços
- CRUD completo de serviços
- Visualização em Cards ou Tabela
- Categorias organizadas
- Controle de preços e duração
- Status ativo/inativo
- Ícones personalizados (FontAwesome)
- Tabela de preços por categoria

### 💰 Financeiro
- Receita mensal detalhada
- Receita anual com comparativo
- 4 gráficos interativos (Chart.js)
- Análise por categoria de serviço
- Formas de pagamento
- Detalhamento diário (31 dias)
- Ticket médio calculado

### 📄 Relatórios
- 3 relatórios rápidos (Dia/Semana/Mês)
- 14 tipos de relatórios especializados
- Relatório personalizado configurável
- Múltiplos formatos (PDF/Excel/CSV)
- Histórico de relatórios gerados

### ⚙️ Configurações
- 7 categorias de configurações
- Dados da barbearia
- Horário de funcionamento
- Configurações de agendamento
- Notificações (Email/SMS/Push)
- Gerenciamento de usuários
- 3 níveis de permissão
- Segurança e backup automático

---

## 🛠️ Tecnologias

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna
- **JavaScript ES6+** - Lógica e interatividade
- **Bootstrap 5.3.2** - Framework CSS responsivo

### Bibliotecas
- **Chart.js** - Gráficos interativos
- **Font Awesome 6.5.1** - Ícones vetoriais
- **Google Fonts** - Tipografia (Playfair Display + Barlow)

---

## 📁 Estrutura do Projeto

```
barbershop-premium/
│
├── login.html                    # Página de login
├── dashboard.html                # Dashboard principal
├── dashboard.js                  # Lógica do dashboard
├── agendamentos.html             # Painel de agendamentos
├── clientes.html                 # Gestão de clientes
├── servicos.html                 # Gestão de serviços
├── financeiro.html               # Análise financeira
├── relatorios.html               # Geração de relatórios
├── configuracoes.html            # Configurações do sistema
├── dashboard-style.css           # Estilos compartilhados
├── README.md                     # Documentação
└── DASHBOARD-README.md           # Documentação específica
```

### 📊 Estatísticas
- **Total de Arquivos:** 11
- **Linhas de Código:** ~3.500+
- **Páginas Completas:** 9
- **Serviços Mockados:** 8
- **Clientes Mockados:** 15
- **Agendamentos Mockados:** 12

---

## 💻 Instalação

### Método 1: Download Direto
1. Baixe os arquivos
2. Abra `login.html` no navegador

### Método 2: Servidor Local

**Python:**
```bash
python -m http.server 8000
# Acesse: http://localhost:8000/login.html
```

**PHP:**
```bash
php -S localhost:8000
# Acesse: http://localhost:8000/login.html
```

**Node.js:**
```bash
npm install -g http-server
http-server -p 8000
# Acesse: http://localhost:8000/login.html
```

---

## 🎮 Como Usar

### Login
**Credenciais:**
```
Usuário: admin
Senha: admin123
```

### Navegação
- 📊 **Dashboard** - Visão geral
- 📅 **Agendamentos** - Próximos clientes
- 👥 **Clientes** - Base de clientes
- ✂️ **Serviços** - Catálogo
- 💰 **Financeiro** - Receitas
- 📄 **Relatórios** - Reports
- ⚙️ **Configurações** - Personalização

---

## 📱 Páginas do Sistema

### 🔐 Login
- Design premium com animações
- Validação de campos
- Credenciais de teste visíveis

### 📊 Dashboard
- 4 cards de métricas
- Gráfico de faturamento (30 dias)
- Top 5 clientes
- Agendamentos do dia

### 📅 Agendamentos
- Lista de próximos 10 atendimentos
- Auto-refresh (30s)
- Sistema de tolerância (15min)
- Horários disponíveis
- Alertas de atrasos

### 👥 Clientes
- 15 clientes mockados
- Busca e filtros
- CRUD completo
- Badge VIP automático

### ✂️ Serviços
- 8 serviços pré-cadastrados
- Views: Cards e Tabela
- CRUD completo
- 5 categorias
- Tabela de preços

### 💰 Financeiro
- Receita mensal: R$ 14.025,00
- Receita anual: R$ 168.275,00
- 4 gráficos interativos
- Detalhamento diário

### 📄 Relatórios
- 14 tipos de relatórios
- Relatório personalizado
- Formatos: PDF, Excel, CSV
- Histórico de gerados

### ⚙️ Configurações
- 7 abas de configuração
- Horário de funcionamento
- Notificações
- Usuários e permissões
- Backup automático

---

## 🎭 Dados Mockados

**Agendamentos:** 12 registros  
**Clientes:** 15 registros  
**Serviços:** 8 registros  
**Receita Mensal:** R$ 14.025,00  
**Receita Anual:** R$ 168.275,00  

---

## 🎨 Personalização

### Cores
Edite `dashboard-style.css`:
```css
:root {
    --primary-black: #0a0a0a;
    --accent-gold: #d4af37;
    /* ... outras cores */
}
```

### Logo
Edite a sidebar em cada página:
```html
<div class="sidebar-logo">SEU LOGO</div>
```

### Credenciais
Edite `login.html`:
```javascript
if (username === 'SEU_USER' && password === 'SUA_SENHA') {
    // Login
}
```

---

## 🔒 Segurança

### ⚠️ IMPORTANTE
**Este é um projeto FRONTEND. Não use em produção sem backend!**

### Implementado
✅ Validação de formulários  
✅ Autenticação básica  
✅ Proteção de rotas  
✅ Sanitização visual  

### Não Implementado (Requer Backend)
❌ Hash de senhas  
❌ SQL Injection protection  
❌ CSRF tokens (server)  
❌ Rate limiting (server)  
❌ Validação server-side  

### Para Produção
1. Implementar backend (PHP/Node/Python)
2. Banco de dados seguro
3. HTTPS obrigatório
4. Hash de senhas (bcrypt)
5. Autenticação 2FA
6. WAF e proteções

---

## 🗺️ Roadmap

### v1.1
- WhatsApp API
- Notificações push
- Exportação PDF
- Multi-idiomas

### v1.2
- Google Calendar
- Fidelidade/Pontos
- Cupons de desconto
- Avaliações

### v2.0 (Backend)
- API REST
- Banco MySQL/PostgreSQL
- Pagamento online
- App mobile
- Multi-lojas

---

## ❓ FAQ

**1. Preciso de backend?**  
Não para testes. Sim para produção.

**2. Funciona em hospedagem compartilhada?**  
Sim, mas sem persistência de dados.

**3. Como integrar banco de dados?**  
Criar backend com APIs REST.

**4. Posso usar em produção?**  
Não recomendado sem backend.

**5. Funciona offline?**  
Parcialmente. CDNs requerem internet.

---

## 📜 Licença

MIT License - Uso livre para projetos pessoais e comerciais.

---

## 📞 Contato

**Desenvolvedor:** Alexandre Bruno Cosmo
**GitHub:** [github.com/ABCOSMO](https://github.com)  
**Email:** abcosmo04@gmail.com  

---

## 🙏 Créditos

- Bootstrap - Framework CSS
- Chart.js - Gráficos
- Font Awesome - Ícones
- Google Fonts - Tipografia

---

## 🌟 Mostre seu Apoio

Se este projeto te ajudou, dê uma ⭐️!

---

## 📊 Status

```
✅ Frontend: 100% Completo
⏳ Backend: 0% (Planejamento)
✅ Documentação: 100%
```

---

<div align="center">

**💈 Desenvolvido com ❤️ para Barbearias Premium**

[⬆ Voltar ao topo](#-barbershop-premium---sistema-de-gestão)

</div>
