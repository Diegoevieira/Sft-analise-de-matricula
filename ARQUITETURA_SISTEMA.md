# Arquitetura do Sistema DocAnalyzer

## Visão Geral

Sistema SaaS de análise automatizada de conformidade entre documentos cartoriais (matrículas e certidões), utilizando pipeline estruturado de IA com prompts fixos e versionados.

---

## 🎯 Objetivo do Sistema

Validar automaticamente a conformidade entre **matrícula imobiliária** e **certidão cartorial**, identificando:
- Conformidades (dados que batem)
- Divergências críticas (problemas graves)
- Divergências menores (variações aceitáveis)
- Ausências de informação

**Diferencial**: Sistema não expõe resultados intermediários ao usuário. Apenas o relatório final é exibido.

---

## 📊 Fluxo de Processamento (Pipeline Interno)

```
┌──────────────────────────────────────────────────────────────────┐
│                         PIPELINE INTERNO                         │
└──────────────────────────────────────────────────────────────────┘

Arquivo A (PDF Matrícula)
         ↓
    [Prompt A] (fixo, versionado, interno)
         ↓
  Resultado A (JSON estruturado, INTERNO, não exibido)
         │
         │
Arquivo B (PDF Certidão)
         ↓
    [Prompt B] (fixo, versionado, interno)
         ↓
  Resultado B (JSON estruturado, INTERNO, não exibido)
         │
         ↓
   Resultado A + Resultado B
         ↓
  [Prompt Checklist] (fixo, interno)
         ↓
  Relatório Final (ÚNICO conteúdo exibido ao usuário)
```

---

## 🏗️ Arquitetura em Camadas

### 1. Camada de Interface (Frontend)

**Responsabilidade**: Interação com usuário

**Componentes**:
- `HomePage.tsx` - Landing page institucional
- `AnaliseCompletaPage.tsx` - Página única de análise
- `ConfigGuide.tsx` - Guia de configuração da API Key

**Regras**:
- ✅ Usuário faz upload de 2 PDFs (matrícula + certidão)
- ✅ Usuário clica em "Analisar Conformidade"
- ❌ Usuário NÃO vê campos de prompt
- ❌ Usuário NÃO edita lógica interna
- ❌ Usuário NÃO vê Resultado A ou Resultado B

---

### 2. Camada de Inteligência (Backend/Serviços)

#### 2.1. Sistema de Prompts (`prompts.ts`)

**Responsabilidade**: Centralizar todos os prompts do sistema

**Estrutura**:

```typescript
export const PROMPT_A = {
  versao: "1.0.0",
  nome: "Extração de Matrícula Imobiliária",
  prompt: "..." // Prompt técnico completo
};

export const PROMPT_B = {
  versao: "1.0.0",
  nome: "Extração de Certidão Cartorial",
  prompt: "..." // Prompt técnico completo
};

export const PROMPT_CHECKLIST = {
  versao: "1.0.0",
  nome: "Checklist de Conformidade Registral",
  prompt: "..." // Prompt de validação cruzada
};
```

**Características**:
- Prompts são **imutáveis**
- Cada prompt possui **número de versão**
- Histórico de versões para auditoria
- Metadados rastreáveis

---

#### 2.2. Serviço de Documentos (`documentService.ts`)

**Responsabilidade**: Executar o pipeline completo

**Funções Principais**:

##### `processarMatricula(arquivo: File): ResultadoMatricula`
- Converte PDF para base64
- Envia para Claude API com **Prompt A**
- Extrai JSON estruturado
- **Não retorna para interface** (uso interno)

**Estrutura do Resultado A**:
```json
{
  "numero_matricula": "12345",
  "proprietario": {
    "nome_completo": "João da Silva",
    "cpf_cnpj": "123.456.789-00",
    "estado_civil": "Casado",
    "regime_bens": "Comunhão parcial"
  },
  "imovel": {
    "endereco_completo": "Rua X, 100",
    "area_total_m2": 250,
    "area_construida_m2": 150,
    "descricao": "Casa térrea",
    "confrontacoes": {
      "frente": "Rua X",
      "fundos": "Imóvel de Maria",
      "lateral_direita": "Imóvel de Pedro",
      "lateral_esquerda": "Rua Y"
    }
  },
  "registros": {
    "data_abertura": "2020-01-15",
    "data_ultimo_registro": "2025-11-20",
    "onus_gravames": ["Hipoteca Banco XYZ"],
    "hipotecas": ["R$ 200.000,00 em favor do Banco XYZ"],
    "penhoras": [],
    "averbacoes": ["Av. 1: Construção concluída"]
  },
  "observacoes": null
}
```

---

##### `processarCertidao(arquivo: File): ResultadoCertidao`
- Converte PDF para base64
- Envia para Claude API com **Prompt B**
- Extrai JSON estruturado
- **Não retorna para interface** (uso interno)

**Estrutura do Resultado B**:
```json
{
  "tipo_certidao": "Certidão de Inteiro Teor",
  "numero_certidao": "CT-98765",
  "data_emissao": "2026-01-20",
  "data_validade": "2026-04-20",
  "requerente": {
    "nome_completo": "João da Silva",
    "cpf_cnpj": "123.456.789-00"
  },
  "imovel": {
    "matricula_referencia": "12345",
    "endereco_completo": "Rua X, nº 100",
    "area_total_m2": 250,
    "descricao": "Imóvel residencial"
  },
  "registros": {
    "proprietario_atual": "João da Silva",
    "onus_encontrados": ["Hipoteca"],
    "pendencias": [],
    "restricoes": []
  },
  "autenticacao": {
    "cartorio": "1º Ofício de Registro de Imóveis",
    "oficial": "Dr. Carlos Santos",
    "selo": "ABC-123-XYZ"
  },
  "observacoes": null
}
```

---

##### `gerarRelatorioFinal(resultadoA, resultadoB): string`
- Recebe **apenas** os dados estruturados (não PDFs)
- Envia para Claude API com **Prompt Checklist**
- Compara campo a campo
- Classifica divergências (crítica/menor)
- Gera relatório técnico-jurídico
- **Este é o único resultado retornado para interface**

**Formato do Relatório Final**:
```
## RELATÓRIO DE CONFORMIDADE REGISTRAL

### 1. IDENTIFICAÇÃO DOS DOCUMENTOS
- Matrícula: 12345
- Certidão: CT-98765 (Inteiro Teor)
- Data da Análise: 04/02/2026 às 15:30

### 2. CONFORMIDADES VALIDADAS ✓
- Nome do Proprietário: IDÊNTICO (João da Silva)
- CPF: IDÊNTICO (123.456.789-00)
- Número da Matrícula: COMPATÍVEL (12345)
- Área Total: IDÊNTICO (250 m²)
- Ônus: COMPATÍVEL (Hipoteca presente em ambos)

### 3. DIVERGÊNCIAS CRÍTICAS ⚠️
Nenhuma divergência crítica identificada.

### 4. DIVERGÊNCIAS DE ATENÇÃO ⚠
- Endereço: Variação de formatação
  - Matrícula: "Rua X, 100"
  - Certidão: "Rua X, nº 100"
  - Análise: Mesmo local, grafia diferente. Aceitável.

### 5. AUSÊNCIAS DE INFORMAÇÃO ℹ️
- Regime de bens: Informado na matrícula (Comunhão parcial),
  ausente na certidão. Normal para este tipo de certidão.

### 6. AVALIAÇÃO TÉCNICA

**Status:** ✅ APROVADO

**Parecer:**
Os documentos apresentam conformidade satisfatória. Divergência
de endereço é meramente formal (formatação). Ausências de
informação são esperadas dado o tipo de certidão. Não há
inconsistências que impeçam a aprovação.

**Recomendações:**
- Documentos aptos para utilização registral
- Nenhuma ação corretiva necessária

---
**Versão do Sistema:** 1.0.0
**Data da Análise:** 04/02/2026 15:30:22
```

---

##### `analisarConformidade(arquivoMatricula, arquivoCertidao): string`
**Função Principal (Pública)**

Orquestra todo o pipeline:
1. Chama `processarMatricula()` → Resultado A (interno)
2. Chama `processarCertidao()` → Resultado B (interno)
3. Chama `gerarRelatorioFinal()` → Relatório Final (retornado)

**Esta é a ÚNICA função chamada pela interface.**

---

## 🔐 Segurança e Auditoria

### Versionamento de Prompts

Cada prompt possui:
```typescript
{
  versao: "1.0.0",
  nome: "Nome do Prompt",
  prompt: "Conteúdo técnico"
}
```

### Histórico de Versões

```typescript
export const HISTORICO_VERSOES = [
  {
    versao: "1.0.0",
    data: "2026-02-04",
    alteracoes: [
      "Versão inicial do sistema",
      "Prompt A: Extração de matrícula",
      "Prompt B: Extração de certidão",
      "Prompt Checklist: Validação de conformidade"
    ]
  }
];
```

### Metadados de Auditoria

Cada análise inclui:
- Versão do sistema
- Versão de cada prompt utilizado
- Data/hora da análise
- Rastreabilidade completa

---

## 📁 Estrutura de Arquivos

```
/workspace/
├── src/
│   ├── pages/
│   │   ├── HomePage.tsx                   # Landing page
│   │   └── AnaliseCompletaPage.tsx        # Página de análise
│   ├── services/
│   │   ├── prompts.ts                     # Prompts fixos e versionados
│   │   └── documentService.ts             # Pipeline de processamento
│   ├── components/
│   │   ├── ConfigGuide.tsx                # Guia de config
│   │   └── ui/                            # Componentes shadcn/ui
│   └── App.tsx                            # Rotas
├── .env                                   # API Key (criar)
├── .env.example                           # Exemplo de config
├── ARQUITETURA_SISTEMA.md                 # Este arquivo
└── README.md                              # Documentação de uso
```

---

## 🚀 Diferenciais Arquiteturais

### 1. Prompts Fixos e Versionados
✅ **Problema resolvido**: Inconsistência entre análises
✅ **Benefício**: Auditoria completa, rastreabilidade
✅ **Vantagem comercial**: Conformidade legal, segurança jurídica

### 2. Resultados Intermediários Internos
✅ **Problema resolvido**: Confusão do usuário com dados brutos
✅ **Benefício**: UX simplificada, foco no resultado final
✅ **Vantagem comercial**: Operação intuitiva, não requer treinamento

### 3. Pipeline Estruturado
✅ **Problema resolvido**: Processamento ad-hoc e não padronizado
✅ **Benefício**: Qualidade consistente, escalabilidade
✅ **Vantagem comercial**: Confiabilidade operacional

### 4. Adaptável Sem Customização Manual
✅ **Problema resolvido**: Softwares engessados com campos fixos
✅ **Benefício**: Funciona com qualquer formato de PDF
✅ **Vantagem comercial**: Não precisa customizar para cada cartório

---

## 🔧 Tecnologias Utilizadas

### Frontend
- React 19 + TypeScript
- Vite 7 (build tool)
- Tailwind CSS 4 (estilização)
- shadcn/ui (componentes)
- React Router DOM (roteamento)

### IA/Backend
- Anthropic Claude API (Claude 3.5 Sonnet)
- Processamento nativo de PDFs
- Extração estruturada em JSON
- Validação cruzada com LLM

### Infraestrutura
- Prompts versionados e imutáveis
- Pipeline em 3 etapas
- Metadados de auditoria
- Error handling robusto

---

## 📊 Custos Operacionais

### Por Análise Completa

**Modelo**: Claude 3.5 Sonnet (20241022)

**Tokens Estimados**:
- Etapa 1 (Matrícula): ~10.000 tokens input + 1.000 tokens output
- Etapa 2 (Certidão): ~10.000 tokens input + 1.000 tokens output
- Etapa 3 (Relatório): ~2.000 tokens input + 1.500 tokens output

**Total por análise**: ~25.500 tokens

**Custo Estimado**:
- Input: ~$0.075 (25.000 tokens × $3/1M)
- Output: ~$0.053 (3.500 tokens × $15/1M)
- **Total: ~$0.13 por análise (~R$ 0,70)**

### Viabilidade Comercial

| Cartório | Análises/mês | Custo API | Preço Sugerido | Margem |
|----------|--------------|-----------|----------------|--------|
| Pequeno  | 100          | R$ 70     | R$ 299         | 77%    |
| Médio    | 500          | R$ 350    | R$ 999         | 65%    |
| Grande   | 2000         | R$ 1.400  | R$ 2.999       | 53%    |

**Margem saudável mesmo com alto volume.**

---

## 🔄 Fluxo de Atualização de Prompts

### Quando Atualizar Prompts?

- Melhoria na precisão de extração
- Novos campos identificados como relevantes
- Ajustes em critérios de validação
- Feedback de operadores de cartório

### Como Atualizar (Procedimento Seguro)

1. **Criar Nova Versão**:
```typescript
export const PROMPT_A = {
  versao: "1.1.0", // Incrementar versão
  nome: "Extração de Matrícula Imobiliária",
  prompt: "... novo prompt ..."
};
```

2. **Atualizar Histórico**:
```typescript
export const HISTORICO_VERSOES = [
  {
    versao: "1.1.0",
    data: "2026-03-15",
    alteracoes: [
      "Prompt A: Adicionado campo 'matricula_anterior'",
      "Prompt Checklist: Validação de histórico de proprietários"
    ]
  },
  // ... versões anteriores
];
```

3. **Testar em Ambiente Controlado**
4. **Deploy com Versionamento**
5. **Análises antigas permanecem rastreáveis** (cada análise guarda versão usada)

---

## 🧪 Testes e Validação

### Testes Recomendados

1. **Teste de Conformidade Total**
   - Matrícula e certidão com dados idênticos
   - Resultado esperado: APROVADO

2. **Teste de Divergência Crítica**
   - Matrícula com proprietário A, certidão com proprietário B
   - Resultado esperado: REPROVADO

3. **Teste de Divergência Menor**
   - Variações de grafia (José da Silva vs Jose Silva)
   - Resultado esperado: ATENÇÃO (aprovado com ressalvas)

4. **Teste de Ausências**
   - Campos presentes em um documento mas não no outro
   - Resultado esperado: Relatório claro sobre ausências

---

## 🎯 Escalabilidade e Melhorias Futuras

### Curto Prazo (3-6 meses)
- [ ] Backend próprio (API intermediária)
- [ ] Banco de dados para histórico de análises
- [ ] Dashboard de estatísticas
- [ ] Sistema de créditos/assinatura

### Médio Prazo (6-12 meses)
- [ ] Autenticação e multi-tenant
- [ ] Templates de relatório personalizáveis
- [ ] Análise em lote (múltiplos documentos)
- [ ] Exportação de relatórios em PDF

### Longo Prazo (12+ meses)
- [ ] API pública para integrações
- [ ] Fine-tuning de modelo específico
- [ ] Suporte a mais tipos de documentos
- [ ] Análise de conformidade com legislação automatizada

---

## 🏆 Conclusão

O **DocAnalyzer** possui arquitetura sólida, escalável e auditável, projetada especificamente para o contexto jurídico-cartorial brasileiro.

**Principais Conquistas Arquiteturais**:
✅ Separação clara entre interface e lógica
✅ Prompts fixos e versionados (auditoria)
✅ Pipeline estruturado e previsível
✅ Resultados intermediários internos
✅ Adaptável sem customização manual
✅ Conformidade legal garantida

**Pronto para produção e escala.**

---

**Desenvolvido para profissionais jurídicos com foco em segurança, conformidade e escalabilidade.**
