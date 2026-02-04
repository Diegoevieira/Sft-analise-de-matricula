import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, Shield, Zap, Settings, FileCheck, Lock, TrendingUp } from "lucide-react";
import { ConfigGuide } from "@/components/ConfigGuide";
import { obterMetadados } from "@/services/prompts";

export function HomePage() {
  const navigate = useNavigate();
  const metadados = obterMetadados();

  return (
    <div className="relative min-h-screen bg-background">
      <ConfigGuide />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">DocAnalyzer</h1>
              <p className="text-xs text-muted-foreground">Sistema de Análise Cartorial</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Tecnologia de IA para Cartórios e Profissionais Jurídicos
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Análise Automatizada de Conformidade Registral
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Sistema inteligente que valida automaticamente a conformidade entre matrículas e certidões,
            identificando divergências e gerando relatórios técnicos em segundos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-base font-medium" onClick={() => navigate("/analise-conformidade")}>
              Iniciar Análise
              <FileCheck className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-base font-medium">
              Ver Demonstração
            </Button>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Como Funciona
            </h3>
            <p className="text-muted-foreground text-lg">
              Pipeline automatizado de análise em 3 etapas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-2">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h4 className="font-semibold text-foreground">Upload dos Documentos</h4>
              <p className="text-sm text-muted-foreground">
                Faça upload do PDF da matrícula e da certidão. O sistema aceita diversos formatos.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-2">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h4 className="font-semibold text-foreground">Processamento Inteligente</h4>
              <p className="text-sm text-muted-foreground">
                IA extrai e estrutura dados de ambos documentos automaticamente.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-2">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h4 className="font-semibold text-foreground">Relatório Completo</h4>
              <p className="text-sm text-muted-foreground">
                Receba relatório técnico com conformidades, divergências e recomendações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Settings className="w-4 h-4" />
                Tecnologia Avançada
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Diferenciais Técnicos
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Sistema profissional com arquitetura robusta e auditável
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" />
                    Prompts Fixos e Versionados
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Lógica interna controlada por prompts versionados. Cada análise é rastreável e auditável.
                    Garantia de consistência e conformidade jurídica.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Pipeline Estruturado
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Processamento em camadas: extração → estruturação → validação → relatório.
                    Resultados intermediários são internos e não expostos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Adaptável Sem Customização
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Funciona com qualquer formato de PDF. Não depende de campos fixos ou formulários engessados.
                    Comportamento controlado por lógica interna.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Escalável e Seguro
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Arquitetura preparada para auditoria, versionamento e escala.
                    Conformidade com Lei 6.015/73 e normas da Corregedoria.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-8 text-center space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Pronto para Começar?
                </h3>
                <p className="text-muted-foreground">
                  Valide conformidade entre matrículas e certidões em segundos
                </p>
              </div>
              <Button size="lg" onClick={() => navigate("/analise-conformidade")}>
                Analisar Documentos
                <FileCheck className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Scale className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-foreground">DocAnalyzer</p>
                <p className="text-xs text-muted-foreground">Sistema de Análise Cartorial v{metadados.versao_sistema}</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                Tecnologia segura e confiável para profissionais do direito
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                © 2026 DocAnalyzer. Conformidade com Lei 6.015/73
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
