import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { KeyRound, ExternalLink, Shield } from "lucide-react";

export function ConfigGuide() {
  const hasApiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (hasApiKey) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <KeyRound className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Configuração Necessária</CardTitle>
              <CardDescription>Configure sua API Key para começar</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert className="border-primary/50 bg-primary/5">
            <Shield className="w-4 h-4 text-primary" />
            <AlertDescription className="text-sm">
              O DocAnalyzer utiliza inteligência artificial da Anthropic Claude para processar documentos cartoriais com precisão jurídica.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Como Configurar:</h3>
              <ol className="space-y-3 text-sm text-muted-foreground ml-6 list-decimal">
                <li>
                  Acesse o console da Anthropic e crie uma API Key:
                  <Button
                    variant="link"
                    className="ml-2 p-0 h-auto"
                    onClick={() => window.open("https://console.anthropic.com/", "_blank")}
                  >
                    console.anthropic.com
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
                </li>
                <li>Crie um arquivo chamado <code className="bg-muted px-2 py-0.5 rounded text-xs font-mono">.env</code> na raiz do projeto</li>
                <li>
                  Adicione a seguinte linha no arquivo:
                  <div className="bg-muted rounded-lg p-3 mt-2 font-mono text-xs">
                    VITE_ANTHROPIC_API_KEY=sua_chave_aqui
                  </div>
                </li>
                <li>Salve o arquivo e recarregue a página</li>
              </ol>
            </div>

            <Alert>
              <AlertDescription className="text-xs">
                <strong>Importante:</strong> Mantenha sua API Key segura. Nunca compartilhe ou envie para repositórios públicos.
              </AlertDescription>
            </Alert>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Após configurar, o sistema estará pronto para processar matrículas e certidões
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
