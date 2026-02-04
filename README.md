# DocAnalyzer - Sistema de Análise Cartorial

Sistema SaaS de análise automatizada de documentos cartoriais com Inteligência Artificial.

---

## 🎯 Funcionalidades

### 1. Análise de Matrícula
Extraia dados específicos de matrículas imobiliárias:
- Nome do proprietário, CPF/CNPJ
- Área total, confrontações
- Ônus, gravames, hipotecas
- Histórico de transmissões
- E qualquer outro dado através de prompts personalizados

### 2. Análise de Certidão
Processe certidões e extraia informações essenciais:
- Tipo e número da certidão
- Dados do requerente
- Datas e validades
- Pendências e restrições
- Dados configuráveis por prompt

### 3. Cruzamento de Dados
Compare matrícula e certidão para identificar:
- Conformidades entre documentos
- Divergências críticas
- Divergências menores
- Ausências de informação
- Relatório de conformidade completo

---

## 🚀 Como Usar

### 1. Configuração Inicial

Crie um arquivo `.env` na raiz do projeto com sua API Key da Anthropic:

```bash
VITE_ANTHROPIC_API_KEY=sua_chave_aqui
```

**Como obter a API Key:**
1. Acesse: https://console.anthropic.com/
2. Crie uma conta ou faça login
3. Gere uma nova API Key
4. Cole no arquivo `.env`

### 2. Instalação

```bash
npm install
```

### 3. Executar em Desenvolvimento

```bash
npm run dev
```

O sistema estará disponível em `http://localhost:5173`

### 4. Build para Produção

```bash
npm run build
npm run preview
```

---

## 📖 Estrutura do Sistema

```
/workspace/
├── src/
│   ├── pages/                    # Páginas do sistema
│   │   ├── HomePage.tsx          # Landing page
│   │   ├── AnaliseMatriculaPage.tsx
│   │   ├── AnaliseCertidaoPage.tsx
│   │   └── CruzamentoDadosPage.tsx
│   ├── services/
│   │   └── documentService.ts    # Lógica de processamento IA
│   ├── components/
│   │   ├── ConfigGuide.tsx       # Guia de configuração
│   │   └── ui/                   # Componentes shadcn/ui
│   └── App.tsx                   # Configuração de rotas
├── .env                          # Variáveis de ambiente (criar)
├── .env.example                  # Exemplo de configuração
├── ARQUITETURA.md                # Documentação técnica completa
└── README.md                     # Este arquivo
```

---

## 💡 Diferencial do Sistema

### Personalização Total
Diferente de softwares engessados, o **DocAnalyzer** permite que você defina **exatamente** quais dados extrair através de prompts personalizados.

**Exemplo de Prompt:**
```
Extraia os seguintes dados da matrícula:
- Nome completo do proprietário
- CPF/CNPJ
- Número da matrícula
- Área total do imóvel em m²
- Confrontações (frente, fundos, lateral direita, lateral esquerda)
- Ônus registrados
- Data do último registro
```

O sistema se adapta a **qualquer exigência de cartório**, sem necessidade de atualizações ou customizações.

---

## 🛠️ Tecnologias

- **React 19** + **TypeScript** - Interface moderna e tipada
- **Vite 7** - Build tool rápido
- **Tailwind CSS 4** - Estilização profissional
- **shadcn/ui** - Componentes UI premium
- **Claude 3.5 Sonnet** (Anthropic) - IA para análise de documentos
- **React Router DOM** - Roteamento

---

## 📊 Custos Estimados

### API Claude (Anthropic)

**Por Análise:**
- Matrícula/Certidão: ~R$ 0,25
- Cruzamento de Dados: ~R$ 0,50

**Cenários Mensais:**

| Análises/mês | Custo API | Preço Sugerido | Margem |
|--------------|-----------|----------------|--------|
| 100          | R$ 25     | R$ 199         | 87%    |
| 500          | R$ 125    | R$ 499         | 75%    |
| 2000         | R$ 500    | R$ 1.499       | 67%    |

---

## 🔒 Segurança

- API Key armazenada em variável de ambiente
- Nunca exposta no código-fonte
- Validação obrigatória antes de processar
- Error boundary para proteção da aplicação

---

## 📚 Documentação Completa

Para entender a arquitetura técnica detalhada, fluxos de dados, e possíveis melhorias futuras, consulte:

📄 **[ARQUITETURA.md](./ARQUITETURA.md)**

---

## 🎓 Suporte

Sistema desenvolvido para cartórios e profissionais do direito brasileiro, em conformidade com:
- Lei 6.015/73 (Lei de Registros Públicos)
- Normas da Corregedoria Nacional de Justiça

---

## 📝 Licença

Sistema proprietário. Todos os direitos reservados.

---

**Desenvolvido com tecnologia de ponta para profissionais jurídicos.**
