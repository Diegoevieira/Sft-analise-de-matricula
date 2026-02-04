import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Scale, Upload, ArrowLeft, Loader2, CheckCircle, FileCheck } from "lucide-react";
import { toast } from "sonner";
import { analisarConformidade } from "@/services/documentService";
import { obterMetadados } from "@/services/prompts";

export function AnaliseCompletaPage() {
  const navigate = useNavigate();
  const [arquivoMatricula, setArquivoMatricula] = useState<File | null>(null);
  const [arquivoCertidao, setArquivoCertidao] = useState<File | null>(null);
  const [processando, setProcessando] = useState(false);
  const [etapaAtual, setEtapaAtual] = useState<string>("");
  const [resultado, setResultado] = useState<string | null>(null);

  const handleMatriculaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Por favor, selecione um arquivo PDF válido");
        return;
      }
      setArquivoMatricula(file);
      setResultado(null);
      toast.success("Matrícula carregada com sucesso!");
    }
  };

  const handleCertidaoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Por favor, selecione um arquivo PDF válido");
        return;
      }
      setArquivoCertidao(file);
      setResultado(null);
      toast.success("Certidão carregada com sucesso!");
    }
  };

  const handleAnalisar = async () => {
    if (!arquivoMatricula || !arquivoCertidao) {
      toast.error("Por favor, faça upload da matrícula e da certidão");
      return;
    }

    setProcessando(true);
    setResultado(null);

    try {
      setEtapaAtual("Processando matrícula...");
      await new Promise(resolve => setTimeout(resolve, 500)); // UX

      setEtapaAtual("Processando certidão...");
      await new Promise(resolve => setTimeout(resolve, 500)); // UX

      setEtapaAtual("Gerando relatório de conformidade...");
      const relatorio = await analisarConformidade(arquivoMatricula, arquivoCertidao);

      setResultado(relatorio);
      toast.success("Análise concluída com sucesso!");
    } catch (error) {
      toast.error("Erro ao processar os documentos. Tente novamente.");
      console.error(error);
    } finally {
      setProcessando(false);
      setEtapaAtual("");
    }
  };

  const metadados = obterMetadados();

  return (
    <div className="relative min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">DocAnalyzer</h1>
                <p className="text-xs text-muted-foreground">Análise de Conformidade</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Título */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
              <FileCheck className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Análise de Conformidade Registral</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Faça upload da matrícula e da certidão para gerar um relatório completo de conformidade.
              O sistema validará automaticamente todos os dados relevantes.
            </p>
          </div>

          {/* Cards de Upload */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload Matrícula */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">1. Matrícula do Imóvel</CardTitle>
                <CardDescription>Documento de matrícula imobiliária em PDF</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="matricula-upload">Arquivo PDF</Label>
                  <div className="relative">
                    <input
                      id="matricula-upload"
                      type="file"
                      accept="application/pdf"
                      onChange={handleMatriculaChange}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-4"
                      onClick={() => document.getElementById("matricula-upload")?.click()}
                    >
                      <Upload className="w-5 h-5 mr-3 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        {arquivoMatricula ? (
                          <div>
                            <p className="font-medium truncate">{arquivoMatricula.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(arquivoMatricula.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        ) : (
                          <p className="text-muted-foreground">Selecionar matrícula</p>
                        )}
                      </div>
                    </Button>
                  </div>
                  {arquivoMatricula && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span>Arquivo carregado</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upload Certidão */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">2. Certidão</CardTitle>
                <CardDescription>Documento de certidão em PDF</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="certidao-upload">Arquivo PDF</Label>
                  <div className="relative">
                    <input
                      id="certidao-upload"
                      type="file"
                      accept="application/pdf"
                      onChange={handleCertidaoChange}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-4"
                      onClick={() => document.getElementById("certidao-upload")?.click()}
                    >
                      <Upload className="w-5 h-5 mr-3 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        {arquivoCertidao ? (
                          <div>
                            <p className="font-medium truncate">{arquivoCertidao.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(arquivoCertidao.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        ) : (
                          <p className="text-muted-foreground">Selecionar certidão</p>
                        )}
                      </div>
                    </Button>
                  </div>
                  {arquivoCertidao && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span>Arquivo carregado</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Botão de Análise */}
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="pt-6">
              <Button
                className="w-full"
                size="lg"
                onClick={handleAnalisar}
                disabled={processando || !arquivoMatricula || !arquivoCertidao}
              >
                {processando ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    {etapaAtual}
                  </>
                ) : (
                  <>
                    <FileCheck className="w-5 h-5 mr-2" />
                    Analisar Conformidade
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                O sistema processará ambos documentos e gerará um relatório completo de conformidade
              </p>
            </CardContent>
          </Card>

          {/* Resultado */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Relatório de Conformidade</CardTitle>
              <CardDescription>Resultado da análise automatizada</CardDescription>
            </CardHeader>
            <CardContent>
              {!resultado && !processando && (
                <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                    <FileCheck className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Aguardando análise</p>
                    <p className="text-sm text-muted-foreground">
                      O relatório completo aparecerá aqui
                    </p>
                  </div>
                </div>
              )}

              {processando && (
                <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <div>
                    <p className="font-medium text-foreground">{etapaAtual}</p>
                    <p className="text-sm text-muted-foreground">
                      Este processo pode levar alguns instantes
                    </p>
                  </div>
                </div>
              )}

              {resultado && (
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 border border-border max-h-[600px] overflow-y-auto">
                    <pre className="text-sm whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                      {resultado}
                    </pre>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={() => {
                      navigator.clipboard.writeText(resultado);
                      toast.success("Relatório copiado para a área de transferência!");
                    }}>
                      Copiar Relatório
                    </Button>
                    <Button variant="outline" onClick={() => {
                      const blob = new Blob([resultado], { type: "text/plain" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `relatorio-conformidade-${Date.now()}.txt`;
                      a.click();
                      toast.success("Relatório baixado!");
                    }}>
                      Baixar TXT
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground text-center pt-2 border-t border-border">
                    Versão do Sistema: {metadados.versao_sistema} | Gerado em: {new Date().toLocaleString("pt-BR")}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Informações sobre o Sistema */}
          <Card className="border-border bg-muted/20">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Como Funciona o Sistema</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-foreground mb-2">Pipeline Interno de Análise:</p>
                  <ol className="text-muted-foreground space-y-2 ml-4 list-decimal">
                    <li>
                      <strong>Extração de Dados da Matrícula:</strong> O sistema processa o PDF da matrícula
                      e extrai dados estruturados (proprietário, imóvel, registros, etc)
                    </li>
                    <li>
                      <strong>Extração de Dados da Certidão:</strong> O sistema processa o PDF da certidão
                      e extrai dados estruturados relevantes
                    </li>
                    <li>
                      <strong>Validação Cruzada:</strong> Os dados extraídos são comparados automaticamente
                      usando critérios jurídicos predefinidos
                    </li>
                    <li>
                      <strong>Relatório Final:</strong> Um relatório técnico é gerado com conformidades,
                      divergências e recomendações
                    </li>
                  </ol>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="font-medium text-foreground mb-2">Diferencial Técnico:</p>
                  <ul className="text-muted-foreground space-y-1 ml-4 list-disc">
                    <li>Prompts fixos e versionados internamente (auditoria completa)</li>
                    <li>Resultados intermediários não são expostos ao usuário</li>
                    <li>Análise padronizada independente do formato dos PDFs</li>
                    <li>Sistema adaptável sem necessidade de customização manual</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
