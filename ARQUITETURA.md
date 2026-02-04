# Arquitetura do Sistema DocAnalyzer

## Visão Geral

Sistema SaaS de análise automatizada de documentos cartoriais utilizando Inteligência Artificial, especificamente projetado para se adaptar às exigências únicas de cada cartório.

---

## Estrutura do Projeto

```
/workspace/
├── src/
│   ├── pages/                    # Páginas do sistema
│   │   ├── HomePage.tsx          # Landing page
│   │   ├── AnaliseMatriculaPage.tsx
│   │   ├── AnaliseCertidaoPage.tsx
│   │   └── CruzamentoDadosPage.tsx
│   ├── services/                 # Lógica de negócio
│   │   └── documentService.ts    # Processamento de PDFs com IA
│   ├── components/               # Componentes reutilizáveis
│   │   ├── ConfigGuide.tsx       # Guia de configuração
│   │   ├── theme-toggle.tsx      # Alternador de tema
│   │   └── ui/                   # Componentes shadcn/ui
│   ├── App.tsx                   # Configuração de rotas
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Estilos globais e tema
├── .env.example                  # Exemplo de variáveis de ambiente
└── ARQUITETURA.md                # Este arquivo
```

---

## Funcionalidades Principais

### 1. Análise de Matrícula (`/analise-matricula`)

**Objetivo:** Extrair dados específicos de matrículas imobiliárias em PDF.

**Fluxo:**
1. Usuário faz upload do PDF da matrícula
2. Usuário define prompt personalizado informando quais dados extrair
   - Exemplo: "Extraia proprietário, área total, ônus, confrontações"
3. Sistema converte PDF para base64
4. Sistema envia PDF + prompt para API do Claude
5. IA analisa o documento e extrai somente os dados solicitados
6. Resultado é exibido de forma estruturada para o usuário

**Dados Típicos Extraíveis:**
- Nome do proprietário
- CPF/CNPJ
- Número da matrícula
- Endereço do imóvel
- Área total e área construída
- Confrontações (frente, fundos, laterais)
- Ônus e gravames
- Hipotecas e penhoras
- Histórico de transmissões
- Datas de registro

**Diferencial:** O sistema não possui campos fixos. O usuário define o que extrair através de prompts personalizados.

---

### 2. Análise de Certidão (`/analise-certidao`)

**Objetivo:** Processar certidões cartoriais e extrair informações essenciais.

**Fluxo:**
1. Usuário faz upload do PDF da certidão
2. Usuário define prompt personalizado com os dados desejados
   - Exemplo: "Extraia tipo de certidão, requerente, validade, pendências"
3. Sistema processa o PDF com IA
4. Dados estruturados são retornados ao usuário

**Tipos de Certidões Suportadas:**
- Certidões imobiliárias (inteiro teor, ônus reais, propriedade, vintenária)
- Certidões pessoais (nascimento, casamento, óbito)
- Certidões negativas

**Dados Típicos Extraíveis:**
- Tipo de certidão
- Número da certidão
- Nome do requerente
- CPF/CNPJ
- Data de emissão
- Validade
- Pendências ou restrições
- Observações relevantes

---

### 3. Cruzamento de Dados (`/cruzamento-dados`)

**Objetivo:** Comparar dados da matrícula com certidão para identificar divergências e validar conformidade.

**Fluxo:**
1. Usuário faz upload de ambos os PDFs (matrícula + certidão)
2. Usuário define prompt de comparação
   - Exemplo: "Compare proprietário, CPF, endereço, área. Identifique divergências."
3. Sistema envia ambos os documentos para IA
4. IA compara os dados solicitados
5. Sistema retorna relatório estruturado com:
   - **Conformidades:** Dados idênticos ou compatíveis
   - **Divergências Críticas:** Diferenças que indicam problemas jurídicos
   - **Divergências Menores:** Variações de grafia/formatação
   - **Ausências:** Informações presentes em um documento mas não no outro
   - **Avaliação Geral:** APROVADO / ATENÇÃO / REPROVADO
   - **Recomendações:** Ações sugeridas

**Pontos de Atenção no Cruzamento:**
- Diferenças de nomes ou CPF/CNPJ (crítica)
- Endereços incompatíveis (crítica)
- Áreas com variação superior a 5% (crítica)
- Variações de grafia (menor)
- Abreviações diferentes (menor)
- Formatações distintas (menor)

---

## Arquitetura Técnica

### Stack Tecnológica

```
Frontend:
- React 19 (biblioteca UI)
- TypeScript (tipagem estática)
- Vite 7 (build tool e dev server)
- React Router DOM (roteamento)
- Tailwind CSS 4 (estilização)
- shadcn/ui (componentes UI prontos)
- lucide-react (ícones)
- sonner (notificações toast)

IA/Backend:
- Anthropic Claude API (Claude 3.5 Sonnet)
- Processamento nativo de PDFs pela API
```

### Serviço de Processamento (`documentService.ts`)

#### Função: `processarDocumento()`

```typescript
async function processarDocumento(
  arquivo: File,
  promptUsuario: string,
  tipoDocumento: "matricula" | "certidao"
): Promise<string>
```

**Funcionamento:**
1. Valida presença da API Key
2. Converte PDF para base64
3. Monta prompt do sistema baseado no tipo de documento
4. Envia para Claude API:
   - Modelo: `claude-3-5-sonnet-20241022`
   - Max tokens: 4096
   - Conteúdo: PDF + prompt personalizado
5. Retorna dados extraídos em texto estruturado

**Prompts de Sistema:**

**Matrícula:**
```
Você é um especialista em análise de matrículas imobiliárias brasileiras.
Sua função é extrair dados específicos de matrículas com precisão jurídica.
Analise o documento PDF fornecido e extraie SOMENTE os dados solicitados.
Forneça os dados de forma estruturada, clara e objetiva.
Se algum dado não estiver presente, informe explicitamente.
```

**Certidão:**
```
Você é um especialista em análise de certidões cartoriais brasileiras.
Sua função é extrair dados específicos de certidões com precisão jurídica.
Analise o documento PDF fornecido e extraie SOMENTE os dados solicitados.
Forneça os dados de forma estruturada, clara e objetiva.
Se algum dado não estiver presente, informe explicitamente.
```

---

#### Função: `cruzarDados()`

```typescript
async function cruzarDados(
  arquivoMatricula: File,
  arquivoCertidao: File,
  promptCruzamento: string
): Promise<string>
```

**Funcionamento:**
1. Valida presença da API Key
2. Converte ambos os PDFs para base64
3. Monta prompt especializado em conformidade
4. Envia ambos os documentos para Claude API:
   - Modelo: `claude-3-5-sonnet-20241022`
   - Max tokens: 8192 (maior para análise comparativa)
   - Conteúdo: PDF 1 + PDF 2 + prompt de comparação
5. Retorna relatório de conformidade estruturado

**Prompt de Sistema:**
```
Você é um especialista em conformidade de documentos cartoriais brasileiros.
Sua função é comparar dados entre matrícula e certidão, identificando:
1. CONFORMIDADES: Dados idênticos ou compatíveis
2. DIVERGÊNCIAS CRÍTICAS: Diferenças que indicam problemas jurídicos
3. DIVERGÊNCIAS MENORES: Variações de grafia/formatação
4. AUSÊNCIAS: Informações presentes em um mas ausentes no outro

Forneça relatório estruturado com:
- Lista de conformidades
- Lista de divergências críticas
- Lista de divergências menores
- Lista de ausências
- Avaliação geral (APROVADO/ATENÇÃO/REPROVADO)
- Recomendações
```

---

## Configuração e Segurança

### Variáveis de Ambiente

```bash
# .env
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...
```

**Segurança:**
- API Key armazenada em variável de ambiente
- Nunca exposta no código-fonte
- Validação obrigatória antes de processar documentos
- Error boundary exibe tela amigável caso não configurada

### Componente ConfigGuide

Modal de configuração que aparece quando `VITE_ANTHROPIC_API_KEY` não está definida.

**Orienta o usuário:**
1. Acessar console da Anthropic
2. Criar API Key
3. Criar arquivo `.env`
4. Adicionar chave no formato correto
5. Recarregar aplicação

---

## Diferenciais do Sistema

### 1. Personalização Total
- Nenhum campo fixo ou pré-definido
- Usuário controla exatamente o que extrair via prompts
- Adapta-se a qualquer exigência de cartório

### 2. Não-Engessamento
- Diferente de softwares tradicionais que possuem campos rígidos
- Ajuste em tempo real sem necessidade de atualizações
- Flexibilidade para processar documentos não-padrão

### 3. Inteligência Contextual
- IA compreende contexto jurídico brasileiro
- Identifica nuances e variações de grafia
- Classifica divergências por criticidade

### 4. Cruzamento Inteligente
- Comparação automática entre documentos
- Detecção de inconsistências sutis
- Avaliação de conformidade jurídica

### 5. Interface Profissional
- Design institucional e confiável
- Linguagem clara para operadores leigos
- Feedback em tempo real

---

## Fluxo de Dados

```
┌─────────────────┐
│  Usuário        │
│  (Operador      │
│   Cartório)     │
└────────┬────────┘
         │
         │ Upload PDF + Prompt
         ▼
┌─────────────────────────────────────┐
│  Interface (React)                  │
│  - Upload de arquivo                │
│  - Campo de prompt personalizado    │
│  - Validações                       │
└────────┬────────────────────────────┘
         │
         │ File + Prompt
         ▼
┌─────────────────────────────────────┐
│  documentService.ts                 │
│  - Conversão PDF → Base64           │
│  - Montagem de prompt sistema       │
│  - Validação de API Key             │
└────────┬────────────────────────────┘
         │
         │ API Request
         ▼
┌─────────────────────────────────────┐
│  Anthropic Claude API               │
│  - Processamento de PDF nativo      │
│  - Análise com LLM                  │
│  - Extração de dados                │
└────────┬────────────────────────────┘
         │
         │ Dados Estruturados
         ▼
┌─────────────────────────────────────┐
│  Interface (React)                  │
│  - Exibição de resultados           │
│  - Opção de copiar                  │
│  - Feedback visual                  │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────┐
│  Usuário        │
│  (Resultado)    │
└─────────────────┘
```

---

## Escalabilidade

### Possíveis Melhorias Futuras

1. **Backend Próprio:**
   - API intermediária para gerenciar requisições
   - Cache de resultados
   - Histórico de análises
   - Sistema de créditos/assinatura

2. **Banco de Dados:**
   - Armazenar análises realizadas
   - Templates de prompts salvos
   - Histórico de cruzamentos

3. **Autenticação:**
   - Login de usuários
   - Gestão de cartórios
   - Controle de acesso

4. **Features Adicionais:**
   - Análise em lote (múltiplos PDFs)
   - Exportação de relatórios (PDF, Excel)
   - API pública para integrações
   - Dashboard com estatísticas

5. **IA Aprimorada:**
   - Fine-tuning para documentos cartoriais
   - Modelos especializados por tipo de documento
   - OCR avançado para documentos escaneados

---

## Conformidade Legal

O sistema foi projetado para auxiliar profissionais de cartório em conformidade com:
- **Lei 6.015/73** (Lei de Registros Públicos)
- Normas da Corregedoria Nacional de Justiça
- Padrões de segurança jurídica

**Importante:** O sistema é uma ferramenta de auxílio. A responsabilidade final pelas informações extraídas é do operador humano qualificado.

---

## Custos Estimados

### API Claude (Anthropic)

**Modelo:** Claude 3.5 Sonnet (20241022)

**Preços (aproximados):**
- Input: ~$3 por milhão de tokens
- Output: ~$15 por milhão de tokens

**Estimativa por Documento:**
- Matrícula/Certidão (20 páginas): ~10.000 tokens input
- Resposta estruturada: ~1.000 tokens output
- Custo por análise: ~$0,045 (aproximadamente R$ 0,25)

**Cruzamento de Dados:**
- 2 documentos (40 páginas): ~20.000 tokens input
- Relatório: ~2.000 tokens output
- Custo por cruzamento: ~$0,09 (aproximadamente R$ 0,50)

### Viabilidade Comercial

**Cenário 1: Cartório Pequeno**
- 100 análises/mês
- Custo API: R$ 25/mês
- Preço sugerido: R$ 199/mês
- Margem: 87%

**Cenário 2: Cartório Médio**
- 500 análises/mês
- Custo API: R$ 125/mês
- Preço sugerido: R$ 499/mês
- Margem: 75%

**Cenário 3: Cartório Grande**
- 2000 análises/mês
- Custo API: R$ 500/mês
- Preço sugerido: R$ 1.499/mês
- Margem: 67%

---

## Conclusão

O **DocAnalyzer** é uma solução inovadora que resolve um problema real do mercado cartorial: a necessidade de extrair dados de documentos de forma personalizada, sem as limitações de softwares engessados.

**Principais Vantagens:**
✅ Totalmente personalizável via prompts
✅ Não possui campos fixos
✅ Adapta-se a qualquer exigência de cartório
✅ Cruzamento inteligente de dados
✅ Interface profissional e intuitiva
✅ Custos operacionais baixos
✅ Alta margem de lucro potencial

**Tecnologia Robusta:**
✅ React + TypeScript para frontend escalável
✅ Claude API para IA de ponta
✅ Arquitetura limpa e manutenível
✅ Pronto para escalar com melhorias futuras

---

**Desenvolvido com foco em cartórios e profissionais do direito brasileiro.**
