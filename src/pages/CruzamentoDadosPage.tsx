import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Scale, GitCompare, Upload, ArrowLeft, Loader2, CheckCircle, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { cruzarDados } from "@/services/documentService";

export function CruzamentoDadosPage() {
  const navigate = useNavigate();
  const [arquivoMatricula, setArquivoMatricula] = useState<File | null>(null);
  const [arquivoCertidao, setArquivoCertidao] = useState<File | null>(null);
  const [promptCruzamento, setPromptCruzamento] = useState("");
  const [processando, setProcessando] = useState(false);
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

  const handleCruzar = async () => {
    if (!arquivoMatricula || !arquivoCertidao) {
      toast.error("Por favor, faça upload da matrícula e da certidão");
      return;
    }

    if (!promptCruzamento.trim()) {
      toast.error("Por favor, informe quais dados você deseja comparar");
      return;
    }

    setProcessando(true);
    setResultado(null);

    try {
      const relatorio = await cruzarDados(arquivoMatricula, arquivoCertidao, promptCruzamento);
      setResultado(relatorio);
      toast.success("Cruzamento concluído com sucesso!");
    } catch (error) {
      toast.error("Erro ao processar os documentos. Tente novamente.");
      console.error(error);
    } finally {
      setProcessando(false);
    }
  };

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
                <p className="text-xs text-muted-foreground">Cruzamento de Dados</p>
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
              <GitCompare className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Cruzamento de Dados</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare dados da matrícula com a certidão para identificar divergências, inconsistências ou validar conformidade registral.
            </p>
          </div>

          {/* Cards de Upload */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload Matrícula */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Matrícula</CardTitle>
                <CardDescription>Documento de matrícula imobiliária</CardDescription>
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
                      className="w-full justify-start text-left"
                      onClick={() => document.getElementById("matricula-upload")?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {arquivoMatricula ? arquivoMatricula.name : "Selecione a matrícula"}
                    </Button>
                  </div>
                  {arquivoMatricula && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span>{(arquivoMatricula.size / 1024).toFixed(2)} KB</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upload Certidão */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Certidão</CardTitle>
                <CardDescription>Documento de certidão</CardDescription>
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
                      className="w-full justify-start text-left"
                      onClick={() => document.getElementById("certidao-upload")?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {arquivoCertidao ? arquivoCertidao.name : "Selecione a certidão"}
                    </Button>
                  </div>
                  {arquivoCertidao && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span>{(arquivoCertidao.size / 1024).toFixed(2)} KB</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Configuração de Cruzamento */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Configuração da Comparação</CardTitle>
              <CardDescription>Defina quais dados devem ser comparados entre os documentos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="prompt-cruzamento">Dados a Comparar</Label>
                <Textarea
                  id="prompt-cruzamento"
                  placeholder="Exemplo:&#10;&#10;Compare os seguintes dados entre matrícula e certidão:&#10;&#10;1. Nome do proprietário (verificar identidade exata)&#10;2. CPF/CNPJ (validar correspondência)&#10;3. Endereço do imóvel (conferir consistência)&#10;4. Área total (comparar valores)&#10;5. Confrontações (validar compatibilidade)&#10;6. Número da matrícula (conferir referência)&#10;&#10;Relatório esperado:&#10;- Lista de dados que estão idênticos&#10;- Lista de divergências encontradas&#10;- Ausências de informação em algum documento&#10;- Avaliação de conformidade geral"
                  value={promptCruzamento}
                  onChange={(e) => setPromptCruzamento(e.target.value)}
                  className="min-h-[250px] resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Seja específico sobre quais campos comparar e que tipo de divergências procurar.
                </p>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleCruzar}
                disabled={processando || !arquivoMatricula || !arquivoCertidao || !promptCruzamento.trim()}
              >
                {processando ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processando Cruzamento...
                  </>
                ) : (
                  <>
                    <GitCompare className="w-4 h-4 mr-2" />
                    Comparar Documentos
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Resultado */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Relatório de Conformidade</CardTitle>
              <CardDescription>Resultado do cruzamento de dados</CardDescription>
            </CardHeader>
            <CardContent>
              {!resultado && !processando && (
                <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                    <GitCompare className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Aguardando cruzamento</p>
                    <p className="text-sm text-muted-foreground">
                      O relatório de comparação aparecerá aqui
                    </p>
                  </div>
                </div>
              )}

              {processando && (
                <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <div>
                    <p className="font-medium text-foreground">Comparando documentos...</p>
                    <p className="text-sm text-muted-foreground">
                      Analisando matrícula e certidão
                    </p>
                  </div>
                </div>
              )}

              {resultado && (
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 border border-border">
                    <pre className="text-sm whitespace-pre-wrap font-mono text-foreground leading-relaxed">
                      {resultado}
                    </pre>
                  </div>
                  <Button variant="outline" className="w-full" onClick={() => {
                    navigator.clipboard.writeText(resultado);
                    toast.success("Relatório copiado para a área de transferência!");
                  }}>
                    Copiar Relatório
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Informações sobre Cruzamento */}
          <Card className="border-border bg-muted/20">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary" />
                Pontos de Atenção no Cruzamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Divergências Críticas:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Diferença de nomes ou CPF/CNPJ</li>
                    <li>Endereços incompatíveis</li>
                    <li>Áreas com variação superior a 5%</li>
                    <li>Referências de matrícula diferentes</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Divergências Menores:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Variações de grafia</li>
                    <li>Abreviações diferentes</li>
                    <li>Formatações distintas</li>
                    <li>Complementos ausentes</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Validações Recomendadas:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Consistência de proprietário</li>
                    <li>Conformidade de medidas</li>
                    <li>Correspondência de datas</li>
                    <li>Compatibilidade de ônus</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Relatório Ideal:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Listagem organizada de dados</li>
                    <li>Classificação de divergências</li>
                    <li>Grau de conformidade geral</li>
                    <li>Recomendações de correção</li>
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
