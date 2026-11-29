import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Download, ShieldCheck, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-semibold text-primary mb-6 shadow-sm">
            <Zap className="h-3.5 w-3.5" />
            <span>Entrega Imediata & Acesso Perpétuo</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Descubra recursos digitais para acelerar seus projetos
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            E-books de arquitetura, cursos completos, kits de UI e templates desenvolvidos por especialistas com pagamento rápido e download instantâneo.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/catalog">
              <Button size="lg" className="gap-2 shadow-lg">
                Explorar Catálogo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="outline" size="lg">
                Criar Conta Gratuita
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Destaques / Vantagens */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Download className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-lg">Download Imediato</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Seu arquivo é liberado imediatamente após a confirmação do pagamento em um painel seguro.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-lg">Pagamento Seguro</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Integração com gateway de pagamentos com suporte a PIX instantâneo, cartão e boleto.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-lg">Materiais Selecionados</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Conteúdos práticos, focados em engenharia de software moderna, design e boas práticas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
