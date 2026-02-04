import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Scale, Upload, ArrowLeft, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { processarDocumento } from "@/services/documentService";

export function AnaliseCertidaoPage() {
  const navigate = useNavigate();
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("");
  const [processando, setProcessando] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast.error("Por favor, selecione um arquivo PDF válido");
        return;
      }
      setArquivo(file);
      setResultado(null);
      toast.success("Arquivo carregado com sucesso!");
    }
  };

  const handleAnalisar = async () => {
    if (!arquivo) {
      toast.error("Por favor, faça upload de uma certidão em PDF");
      return;
    }

    if (!prompt.trim()) {
      toast.error("Por favor, informe quais dados você deseja extrair");
      return;
    }

    setProcessando(true);
    setResultado(null);

    try {
      const dadosExtraidos = await processarDocumento(arquivo, prompt, "certidao");
      setResultado(dadosExtraidos);
      toast.success("Análise concluída com sucesso!");
    } catch (error) {
      toast.error("Erro ao processar o documento. Tente novamente.");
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
                <p className="text-xs text-muted-foreground">Análise de Certidão</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Título */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
              <Scale className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Análise de Certidão</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Faça upload da certidão em PDF e informe quais dados você deseja extrair. O sistema irá processar o documento e retornar as informações solicitadas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card de Upload e Prompt */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Documento e Configuração</CardTitle>
                <CardDescription>Upload do PDF e definição dos dados a extrair</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Upload de Arquivo */}
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Certidão (PDF)</Label>
                  <div className="relative">
                    <input
                      id="file-upload"
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {arquivo ? arquivo.name : "Selecione o arquivo PDF"}
                    </Button>
                  </div>
                  {arquivo && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span>Arquivo carregado: {(arquivo.size / 1024).toFixed(2)} KB</span>
                    </div>
                  )}
                </div>

                {/* Prompt de Extração */}
                <div className="space-y-2">
                  <Label htmlFor="prompt">Dados a Extrair</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Exemplo:&#10;- Nome completo do requerente&#10;- CPF/CNPJ&#10;- Tipo de certidão&#10;- Número da certidão&#10;- Data de emissão&#10;- Validade da certidão&#10;- Pendências ou restrições encontradas&#10;- Observações relevantes"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[300px] resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Informe com clareza quais informações você deseja extrair do documento.
                  </p>
                </div>

                {/* Botão de Análise */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleAnalisar}
                  disabled={processando || !arquivo || !prompt.trim()}
                >
                  {processando ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Scale className="w-4 h-4 mr-2" />
                      Analisar Certidão
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Card de Resultado */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Resultado da Análise</CardTitle>
                <CardDescription>Dados extraídos da certidão</CardDescription>
              </CardHeader>
              <CardContent>
                {!resultado && !processando && (
                  <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                      <Scale className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Aguardando análise</p>
                      <p className="text-sm text-muted-foreground">
                        Os dados extraídos aparecerão aqui
                      </p>
                    </div>
                  </div>
                )}

                {processando && (
                  <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                    <div>
                      <p className="font-medium text-foreground">Processando documento...</p>
                      <p className="text-sm text-muted-foreground">
                        Extraindo dados da certidão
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
                      toast.success("Resultado copiado para a área de transferência!");
                    }}>
                      Copiar Resultado
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Informações Adicionais */}
          <Card className="border-border bg-muted/20">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Tipos de Certidões Suportadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Certidões Imobiliárias:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Certidão de inteiro teor</li>
                    <li>Certidão de ônus reais</li>
                    <li>Certidão de propriedade</li>
                    <li>Certidão vintenária</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Certidões Pessoais:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Certidão de nascimento</li>
                    <li>Certidão de casamento</li>
                    <li>Certidão de óbito</li>
                    <li>Certidões negativas</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Dados Extraíveis:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Informações do requerente</li>
                    <li>Datas e validades</li>
                    <li>Pendências e restrições</li>
                    <li>Assinaturas e carimbos</li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Validações:</p>
                  <ul className="text-muted-foreground space-y-0.5 ml-4 list-disc">
                    <li>Autenticidade</li>
                    <li>Prazo de validade</li>
                    <li>Conformidade legal</li>
                    <li>Dados completos</li>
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
