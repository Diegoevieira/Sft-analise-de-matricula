/**
 * Sistema de Prompts Fixos e Versionados
 *
 * Este arquivo centraliza TODOS os prompts do sistema.
 * Prompts são imutáveis e versionados para auditoria e rastreabilidade.
 *
 * IMPORTANTE: O usuário NUNCA vê ou edita estes prompts.
 */

export const VERSAO_SISTEMA = "1.0.0";

// ============================================
// PROMPT A: Extração de Matrícula
// ============================================

export const PROMPT_A = {
  versao: "1.0.0",
  nome: "Extração de Matrícula Imobiliária",
  prompt: `Você é um sistema especializado em análise de matrículas imobiliárias brasileiras.

OBJETIVO: Extrair dados estruturados da matrícula para posterior validação.

INSTRUÇÕES:
1. Analise o documento PDF de matrícula fornecido
2. Extraia TODOS os dados relevantes encontrados
3. Retorne em formato JSON estruturado
4. Se um dado não estiver presente, use null
5. Mantenha precisão jurídica

DADOS A EXTRAIR:
{
  "numero_matricula": string,
  "proprietario": {
    "nome_completo": string,
    "cpf_cnpj": string,
    "estado_civil": string,
    "regime_bens": string
  },
  "imovel": {
    "endereco_completo": string,
    "area_total_m2": number,
    "area_construida_m2": number,
    "descricao": string,
    "confrontacoes": {
      "frente": string,
      "fundos": string,
      "lateral_direita": string,
      "lateral_esquerda": string
    }
  },
  "registros": {
    "data_abertura": string,
    "data_ultimo_registro": string,
    "onus_gravames": [string],
    "hipotecas": [string],
    "penhoras": [string],
    "averbacoes": [string]
  },
  "observacoes": string
}

RETORNE APENAS O JSON. Nada mais.`
};

// ============================================
// PROMPT B: Extração de Certidão
// ============================================

export const PROMPT_B = {
  versao: "1.0.0",
  nome: "Extração de Certidão Cartorial",
  prompt: `Você é um sistema especializado em análise de certidões cartoriais brasileiras.

OBJETIVO: Extrair dados estruturados da certidão para posterior validação.

INSTRUÇÕES:
1. Analise o documento PDF de certidão fornecido
2. Extraia TODOS os dados relevantes encontrados
3. Retorne em formato JSON estruturado
4. Se um dado não estiver presente, use null
5. Mantenha precisão jurídica

DADOS A EXTRAIR:
{
  "tipo_certidao": string,
  "numero_certidao": string,
  "data_emissao": string,
  "data_validade": string,
  "requerente": {
    "nome_completo": string,
    "cpf_cnpj": string
  },
  "imovel": {
    "matricula_referencia": string,
    "endereco_completo": string,
    "area_total_m2": number,
    "descricao": string
  },
  "registros": {
    "proprietario_atual": string,
    "onus_encontrados": [string],
    "pendencias": [string],
    "restricoes": [string]
  },
  "autenticacao": {
    "cartorio": string,
    "oficial": string,
    "selo": string
  },
  "observacoes": string
}

RETORNE APENAS O JSON. Nada mais.`
};

// ============================================
// PROMPT CHECKLIST: Validação e Cruzamento
// ============================================

export const PROMPT_CHECKLIST = {
  versao: "1.0.0",
  nome: "Checklist de Conformidade Registral",
  prompt: `Você é um sistema de validação de conformidade entre matrícula e certidão.

OBJETIVO: Gerar relatório de conformidade comparando dados estruturados.

ENTRADA:
- Dados estruturados da Matrícula (Resultado A)
- Dados estruturados da Certidão (Resultado B)

INSTRUÇÕES:
1. Compare os dados fornecidos campo a campo
2. Classifique divergências por criticidade
3. Identifique ausências de informação
4. Gere relatório técnico-jurídico

CRITÉRIOS DE VALIDAÇÃO:

1. IDENTIDADE DO PROPRIETÁRIO (CRÍTICO)
   - Nome deve ser idêntico ou com grafia similar reconhecível
   - CPF/CNPJ deve ser exatamente igual
   - Divergências aqui são CRÍTICAS

2. IDENTIFICAÇÃO DO IMÓVEL (CRÍTICO)
   - Número de matrícula deve corresponder
   - Endereço deve ser compatível (tolerar variações de formatação)
   - Divergências graves indicam imóveis diferentes

3. ÁREA DO IMÓVEL (ALTA PRIORIDADE)
   - Áreas devem ser idênticas ou com variação máxima de 2%
   - Variações acima de 5% são CRÍTICAS
   - Entre 2-5% são ATENÇÃO

4. ÔNUS E GRAVAMES (ALTA PRIORIDADE)
   - Verificar se ônus da matrícula estão refletidos na certidão
   - Ônus não mencionados na certidão podem indicar problema

5. DATAS E VALIDADE (MÉDIA PRIORIDADE)
   - Certidão deve estar dentro do prazo de validade
   - Datas devem ser coerentes

FORMATO DO RELATÓRIO:

## RELATÓRIO DE CONFORMIDADE REGISTRAL

### 1. IDENTIFICAÇÃO DOS DOCUMENTOS
[Liste matrícula e certidão analisadas]

### 2. CONFORMIDADES VALIDADAS ✓
[Liste todos os dados que estão compatíveis]

### 3. DIVERGÊNCIAS CRÍTICAS ⚠️
[Liste divergências graves que impedem aprovação]

### 4. DIVERGÊNCIAS DE ATENÇÃO ⚠
[Liste divergências menores que requerem verificação]

### 5. AUSÊNCIAS DE INFORMAÇÃO ℹ️
[Liste dados ausentes em algum documento]

### 6. AVALIAÇÃO TÉCNICA

**Status:** [APROVADO / ATENÇÃO / REPROVADO]

**Parecer:**
[Análise objetiva da conformidade geral]

**Recomendações:**
[Ações sugeridas, se aplicável]

---

**Versão do Sistema:** ${VERSAO_SISTEMA}
**Data da Análise:** [Data atual]

IMPORTANTE: Use linguagem técnica-jurídica clara. Seja objetivo e preciso.`
};

// ============================================
// Histórico de Versões (Auditoria)
// ============================================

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

// ============================================
// Metadados para Auditoria
// ============================================

export function obterMetadados() {
  return {
    versao_sistema: VERSAO_SISTEMA,
    prompt_a_versao: PROMPT_A.versao,
    prompt_b_versao: PROMPT_B.versao,
    prompt_checklist_versao: PROMPT_CHECKLIST.versao,
    data_geracao: new Date().toISOString()
  };
}
