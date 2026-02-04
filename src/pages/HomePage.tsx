import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Scale, GitCompare, Shield, Zap, Settings } from "lucide-react";
import { ConfigGuide } from "@/components/ConfigGuide";

export function HomePage() {
  const navigate = useNavigate();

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
            Análise Inteligente de Documentos Cartoriais
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Extraia dados específicos de matrículas e certidões com precisão, adaptando-se às exigências únicas de cada cartório. Sistema personalizado que se ajusta ao seu fluxo de trabalho.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-base font-medium" onClick={() => navigate("/analise-matricula")}>
              Iniciar Análise
              <Zap className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-base font-medium">
              Ver Demonstração
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Análise de Matrícula */}
          <Card className="border-border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
            <CardHeader className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-semibold">Análise de Matrícula</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Extração automatizada de dados de matrículas imobiliárias com precisão jurídica. Identifique proprietários, ônus, gravames e histórico registral.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="secondary" onClick={() => navigate("/analise-matricula")}>
                Analisar Matrícula
              </Button>
            </CardContent>
          </Card>

          {/* Card 2: Análise de Certidão */}
          <Card className="border-border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
            <CardHeader className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-semibold">Análise de Certidão</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Processamento inteligente de certidões com extração de informações essenciais. Dados estruturados prontos para validação e conferência.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="secondary" onClick={() => navigate("/analise-certidao")}>
                Analisar Certidão
              </Button>
            </CardContent>
          </Card>

          {/* Card 3: Cruzamento de Dados */}
          <Card className="border-border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
            <CardHeader className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <GitCompare className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-semibold">Cruzamento de Dados</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Comparação automática entre matrículas e certidões para detectar divergências, inconsistências e validar conformidade registral.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="secondary" onClick={() => navigate("/cruzamento-dados")}>
                Comparar Documentos
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Personalization Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Settings className="w-4 h-4" />
                Personalização Total
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Adapta-se às Exigências do Seu Cartório
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Cada cartório possui procedimentos e requisitos únicos. Nosso sistema não é engessado como soluções tradicionais.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Prompts Personalizados
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Defina exatamente quais dados extrair de cada documento. Configure campos, padrões e regras conforme sua necessidade específica.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Segurança Jurídica
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Processamento seguro com rastreabilidade completa. Mantenha conformidade com as normas da Lei de Registros Públicos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Sem Limitações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Diferente de softwares rígidos, você controla exatamente o que será analisado. Ajuste a qualquer momento sem depender de atualizações.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Scale className="w-5 h-5 text-primary" />
                    Precisão Profissional
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Tecnologia de IA treinada especificamente para documentos cartoriais brasileiros, garantindo alta acurácia na extração.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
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
                <p className="text-xs text-muted-foreground">Sistema de Análise Cartorial</p>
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
