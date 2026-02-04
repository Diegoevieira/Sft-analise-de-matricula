/**
 * Serviço de Processamento de Documentos Cartoriais
 *
 * ARQUITETURA:
 *
 * Arquivo A (Matrícula) + Prompt A → Resultado A (interno)
 * Arquivo B (Certidão) + Prompt B → Resultado B (interno)
 * Resultado A + Resultado B + Prompt Checklist → Resultado Final (exibido)
 *
 * O usuário NUNCA vê Resultado A ou Resultado B.
 * O usuário NUNCA edita prompts internos.
 */

import { PROMPT_A, PROMPT_B, PROMPT_CHECKLIST, obterMetadados } from "./prompts";

// ============================================
// Tipos Internos
// ============================================

interface ResultadoMatricula {
  numero_matricula: string | null;
  proprietario: {
    nome_completo: string | null;
    cpf_cnpj: string | null;
    estado_civil: string | null;
    regime_bens: string | null;
  };
  imovel: {
    endereco_completo: string | null;
    area_total_m2: number | null;
    area_construida_m2: number | null;
    descricao: string | null;
    confrontacoes: {
      frente: string | null;
      fundos: string | null;
      lateral_direita: string | null;
      lateral_esquerda: string | null;
    };
  };
  registros: {
    data_abertura: string | null;
    data_ultimo_registro: string | null;
    onus_gravames: string[];
    hipotecas: string[];
    penhoras: string[];
    averbacoes: string[];
  };
  observacoes: string | null;
}

interface ResultadoCertidao {
  tipo_certidao: string | null;
  numero_certidao: string | null;
  data_emissao: string | null;
  data_validade: string | null;
  requerente: {
    nome_completo: string | null;
    cpf_cnpj: string | null;
  };
  imovel: {
    matricula_referencia: string | null;
    endereco_completo: string | null;
    area_total_m2: number | null;
    descricao: string | null;
  };
  registros: {
    proprietario_atual: string | null;
    onus_encontrados: string[];
    pendencias: string[];
    restricoes: string[];
  };
  autenticacao: {
    cartorio: string | null;
    oficial: string | null;
    selo: string | null;
  };
  observacoes: string | null;
}

// ============================================
// Utilitários
// ============================================

async function pdfToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      const base64Data = base64.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function chamarClaudeAPI(
  pdfBase64: string,
  promptSistema: string
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "ERRO: Variável de ambiente VITE_ANTHROPIC_API_KEY não está definida. " +
      "Configure o arquivo .env com sua chave da API da Anthropic Claude."
    );
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: {
                type: "base64",
                media_type: "application/pdf",
                data: pdfBase64,
              },
            },
            {
              type: "text",
              text: promptSistema,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Erro na API: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  return data.content[0]?.text || "";
}


// ============================================
// ETAPA 1: Processar Matrícula (Interno)
// ============================================

async function processarMatricula(arquivo: File): Promise<ResultadoMatricula> {
  console.log("[PIPELINE] Etapa 1: Processando matrícula com Prompt A");

  const pdfBase64 = await pdfToBase64(arquivo);
  const respostaRaw = await chamarClaudeAPI(pdfBase64, PROMPT_A.prompt);

  // Extrai JSON da resposta (pode vir com markdown)
  let jsonString = respostaRaw;
  if (respostaRaw.includes("```json")) {
    jsonString = respostaRaw.split("```json")[1].split("```")[0].trim();
  } else if (respostaRaw.includes("```")) {
    jsonString = respostaRaw.split("```")[1].split("```")[0].trim();
  }

  const resultado: ResultadoMatricula = JSON.parse(jsonString);

  console.log("[PIPELINE] Resultado A (interno) gerado com sucesso");
  return resultado;
}

// ============================================
// ETAPA 2: Processar Certidão (Interno)
// ============================================

async function processarCertidao(arquivo: File): Promise<ResultadoCertidao> {
  console.log("[PIPELINE] Etapa 2: Processando certidão com Prompt B");

  const pdfBase64 = await pdfToBase64(arquivo);
  const respostaRaw = await chamarClaudeAPI(pdfBase64, PROMPT_B.prompt);

  // Extrai JSON da resposta
  let jsonString = respostaRaw;
  if (respostaRaw.includes("```json")) {
    jsonString = respostaRaw.split("```json")[1].split("```")[0].trim();
  } else if (respostaRaw.includes("```")) {
    jsonString = respostaRaw.split("```")[1].split("```")[0].trim();
  }

  const resultado: ResultadoCertidao = JSON.parse(jsonString);

  console.log("[PIPELINE] Resultado B (interno) gerado com sucesso");
  return resultado;
}

// ============================================
// ETAPA 3: Gerar Relatório Final (Exibido)
// ============================================

async function gerarRelatorioFinal(
  resultadoA: ResultadoMatricula,
  resultadoB: ResultadoCertidao
): Promise<string> {
  console.log("[PIPELINE] Etapa 3: Gerando relatório final com Prompt Checklist");

  const promptComDados = `${PROMPT_CHECKLIST.prompt}

DADOS DA MATRÍCULA (Resultado A):
${JSON.stringify(resultadoA, null, 2)}

DADOS DA CERTIDÃO (Resultado B):
${JSON.stringify(resultadoB, null, 2)}

Gere o relatório de conformidade completo seguindo o formato especificado.`;

  // Aqui não enviamos PDFs, apenas os dados estruturados
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "ERRO: Variável de ambiente VITE_ANTHROPIC_API_KEY não está definida."
    );
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: promptComDados,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Erro na API: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const relatorio = data.content[0]?.text || "Não foi possível gerar o relatório.";

  console.log("[PIPELINE] Relatório final gerado com sucesso");
  return relatorio;
}

// ============================================
// FUNÇÃO PRINCIPAL: Pipeline Completo
// ============================================

export async function analisarConformidade(
  arquivoMatricula: File,
  arquivoCertidao: File
): Promise<string> {
  console.log("[PIPELINE] Iniciando análise de conformidade");
  console.log("[PIPELINE] Versão do sistema:", obterMetadados().versao_sistema);

  try {
    // Etapa 1: Processar Matrícula (Resultado A - interno)
    const resultadoA = await processarMatricula(arquivoMatricula);

    // Etapa 2: Processar Certidão (Resultado B - interno)
    const resultadoB = await processarCertidao(arquivoCertidao);

    // Etapa 3: Gerar Relatório Final (único resultado exibido)
    const relatorioFinal = await gerarRelatorioFinal(resultadoA, resultadoB);

    console.log("[PIPELINE] Análise concluída com sucesso");
    return relatorioFinal;
  } catch (error) {
    console.error("[PIPELINE] Erro na análise:", error);
    throw error;
  }
}
