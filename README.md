# DocAnalyzer - Sistema de Análise de Conformidade Cartorial

Sistema SaaS profissional para validação automatizada de conformidade entre matrículas e certidões cartoriais.

---

## 🎯 Funcionalidade Principal

**Análise de Conformidade Registral**

O sistema processa automaticamente:
1. **Matrícula Imobiliária** (PDF)
2. **Certidão Cartorial** (PDF)

E gera um **relatório completo de conformidade**, identificando:
- ✅ Conformidades (dados que batem)
- ⚠️ Divergências críticas (problemas graves)
- ⚠️ Divergências de atenção (variações menores)
- ℹ️ Ausências de informação

---

## 🏗️ Arquitetura

### Pipeline Interno (Invisível ao Usuário)

```
Matrícula (PDF) → [Prompt A] → Resultado A (interno, estruturado)
Certidão (PDF)  → [Prompt B] → Resultado B (interno, estruturado)

Resultado A + Resultado B → [Prompt Checklist] → Relatório Final
```

**Características Arquiteturais**:
- ✅ Prompts fixos e versionados (auditoria)
- ✅ Resultados intermediários são internos
- ✅ Apenas o relatório final é exibido
- ✅ Sistema adapta-se a qualquer formato de PDF

---

## 🚀 Como Usar

### 1. Configuração Inicial

Crie um arquivo `.env` na raiz do projeto:

```bash
VITE_ANTHROPIC_API_KEY=sua_chave_aqui
```

**Obter API Key**:
1. Acesse https://console.anthropic.com/
2. Crie uma conta
3. Gere uma nova API Key
4. Cole no arquivo `.env`

### 2. Instalação

```bash
npm install
```

### 3. Executar

```bash
npm run dev
```

Acesse: http://localhost:5173

---

## 📖 Fluxo de Uso

1. Acesse a aplicação
2. Clique em "Iniciar Análise"
3. Faça upload da **matrícula** (PDF)
4. Faça upload da **certidão** (PDF)
5. Clique em "Analisar Conformidade"
6. Aguarde o processamento (10-30 segundos)
7. Receba o relatório completo

**Importante**: Você não precisa preencher nenhum campo ou informar o que deseja extrair. O sistema faz tudo automaticamente.

---

## 🎨 Interface

- **Landing Page**: Apresentação institucional do sistema
- **Página de Análise**: Upload de documentos e exibição de relatório
- **Design Profissional**: Visual institucional com tema azul/cinza
- **Modo Escuro**: Suporte a tema claro e escuro
- **Responsivo**: Funciona em desktop e mobile

---

## 💡 Diferencial Técnico

### Sistemas Tradicionais:
- Campos fixos e formulários engessados
- Usuário precisa informar manualmente o que extrair
- Não se adaptam a formatos diferentes de PDF
- Resultados intermediários confusos

### DocAnalyzer:
- ✅ **Lógica interna fixa** (prompts versionados)
- ✅ **Processamento automático** (sem configuração manual)
- ✅ **Adaptável a qualquer PDF** (não depende de formato)
- ✅ **Relatório limpo e objetivo** (apenas resultado final)

---

## 🛠️ Tecnologias

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS 4** (estilização)
- **shadcn/ui** (componentes)
- **Claude 3.5 Sonnet** (IA da Anthropic)

---

## 📊 Custos

**Por Análise Completa**: ~R$ 0,70

**Cenários Comerciais**:

| Cartório | Análises/mês | Custo API | Preço Sugerido | Margem |
|----------|--------------|-----------|----------------|--------|
| Pequeno  | 100          | R$ 70     | R$ 299         | 77%    |
| Médio    | 500          | R$ 350    | R$ 999         | 65%    |
| Grande   | 2000         | R$ 1.400  | R$ 2.999       | 53%    |

---

## 🔒 Segurança

- API Key armazenada localmente
- Prompts versionados para auditoria
- Conformidade com Lei 6.015/73
- Rastreabilidade completa de análises

---

## 📚 Documentação Completa

Para entender a arquitetura detalhada, pipeline interno e sistema de prompts:

📄 **[ARQUITETURA_SISTEMA.md](./ARQUITETURA_SISTEMA.md)**

---

## 🎓 Suporte

Sistema desenvolvido para cartórios e profissionais jurídicos brasileiros.

**Conformidade**:
- Lei 6.015/73 (Lei de Registros Públicos)
- Normas da Corregedoria Nacional de Justiça

---

## 📁 Estrutura do Projeto

```
/workspace/
├── src/
│   ├── pages/
│   │   ├── HomePage.tsx                # Landing page
│   │   └── AnaliseCompletaPage.tsx     # Página de análise
│   ├── services/
│   │   ├── prompts.ts                  # Prompts fixos e versionados
│   │   └── documentService.ts          # Pipeline de processamento
│   ├── components/
│   │   ├── ConfigGuide.tsx             # Guia de configuração
│   │   └── ui/                         # Componentes shadcn/ui
│   └── App.tsx                         # Rotas
├── .env                                # API Key (criar manualmente)
├── .env.example                        # Exemplo de configuração
├── ARQUITETURA_SISTEMA.md              # Documentação técnica completa
└── README.md                           # Este arquivo
```

---

## 🚀 Build para Produção

```bash
npm run build
npm run preview
```

---

## 📝 Licença

Sistema proprietário. Todos os direitos reservados.

---

**Desenvolvido com tecnologia de ponta para profissionais jurídicos.**

**Versão**: 1.0.0
