/**
 * Serviço de Processamento de Documentos Cartoriais
 *
 * Utiliza IA para extrair dados de PDFs de forma personalizada
 * conforme as exigências de cada cartório.
 */

// Função auxiliar para converter PDF em Base64
async function pdfToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      // Remove o prefixo "data:application/pdf;base64,"
      const base64Data = base64.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Processa um documento PDF (matrícula ou certidão) e extrai dados conforme prompt personalizado
 *
 * @param arquivo - Arquivo PDF a ser processado
 * @param promptUsuario - Prompt personalizado informando quais dados extrair
 * @param tipoDocumento - Tipo do documento: "matricula" ou "certidao"
 * @returns Dados extraídos em formato de texto estruturado
 */
export async function processarDocumento(
  arquivo: File,
  promptUsuario: string,
  tipoDocumento: "matricula" | "certidao"
): Promise<string> {
  // Validação de variável de ambiente
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "ERRO: Variável de ambiente VITE_ANTHROPIC_API_KEY não está definida. " +
      "Configure o arquivo .env com sua chave da API da Anthropic Claude."
    );
  }

  try {
    // Converte o PDF para base64
    const pdfBase64 = await pdfToBase64(arquivo);

    // Monta o prompt do sistema baseado no tipo de documento
    const promptSistema = tipoDocumento === "matricula"
      ? `Você é um especialista em análise de matrículas imobiliárias brasileiras.
Sua função é extrair dados específicos de matrículas com precisão jurídica.
Analise o documento PDF fornecido e extraia SOMENTE os dados solicitados pelo usuário.
Forneça os dados de forma estruturada, clara e objetiva.
Se algum dado solicitado não estiver presente no documento, informe explicitamente.`
      : `Você é um especialista em análise de certidões cartoriais brasileiras.
Sua função é extrair dados específicos de certidões com precisão jurídica.
Analise o documento PDF fornecido e extraia SOMENTE os dados solicitados pelo usuário.
Forneça os dados de forma estruturada, clara e objetiva.
Se algum dado solicitado não estiver presente no documento, informe explicitamente.`;

    // Chamada à API do Claude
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
                text: `${promptSistema}\n\nDados a extrair:\n${promptUsuario}`,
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

    // Extrai o texto da resposta
    const textoExtraido = data.content[0]?.text || "Nenhum dado foi extraído do documento.";

    return textoExtraido;
  } catch (error) {
    console.error("Erro ao processar documento:", error);
    throw error;
  }
}

/**
 * Cruza dados entre matrícula e certidão, identificando divergências e conformidades
 *
 * @param arquivoMatricula - Arquivo PDF da matrícula
 * @param arquivoCertidao - Arquivo PDF da certidão
 * @param promptCruzamento - Prompt informando quais dados comparar
 * @returns Relatório de conformidade e divergências
 */
export async function cruzarDados(
  arquivoMatricula: File,
  arquivoCertidao: File,
  promptCruzamento: string
): Promise<string> {
  // Validação de variável de ambiente
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "ERRO: Variável de ambiente VITE_ANTHROPIC_API_KEY não está definida. " +
      "Configure o arquivo .env com sua chave da API da Anthropic Claude."
    );
  }

  try {
    // Converte ambos os PDFs para base64
    const pdfMatriculaBase64 = await pdfToBase64(arquivoMatricula);
    const pdfCertidaoBase64 = await pdfToBase64(arquivoCertidao);

    const promptSistema = `Você é um especialista em conformidade de documentos cartoriais brasileiros.
Sua função é comparar dados entre matrícula e certidão, identificando:
1. CONFORMIDADES: Dados que estão idênticos ou compatíveis
2. DIVERGÊNCIAS CRÍTICAS: Diferenças que podem indicar problemas jurídicos
3. DIVERGÊNCIAS MENORES: Variações de grafia, formatação ou abreviações
4. AUSÊNCIAS: Informações presentes em um documento mas ausentes no outro

Forneça um relatório estruturado, claro e objetivo com:
- Lista de conformidades encontradas
- Lista de divergências críticas (se houver)
- Lista de divergências menores (se houver)
- Lista de ausências de informação
- Avaliação geral de conformidade (APROVADO / ATENÇÃO / REPROVADO)
- Recomendações (se aplicável)`;

    // Chamada à API do Claude com ambos os documentos
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 8192,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "MATRÍCULA:",
              },
              {
                type: "document",
                source: {
                  type: "base64",
                  media_type: "application/pdf",
                  data: pdfMatriculaBase64,
                },
              },
              {
                type: "text",
                text: "CERTIDÃO:",
              },
              {
                type: "document",
                source: {
                  type: "base64",
                  media_type: "application/pdf",
                  data: pdfCertidaoBase64,
                },
              },
              {
                type: "text",
                text: `${promptSistema}\n\nInstruções de comparação:\n${promptCruzamento}`,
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

    // Extrai o relatório da resposta
    const relatorio = data.content[0]?.text || "Não foi possível gerar o relatório de cruzamento.";

    return relatorio;
  } catch (error) {
    console.error("Erro ao cruzar dados:", error);
    throw error;
  }
}
