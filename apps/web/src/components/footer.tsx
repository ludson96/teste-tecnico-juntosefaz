import React from 'react';
import Link from 'next/link';
import { Package, ShieldCheck, Download, CreditCard, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-card text-muted-foreground mt-auto">
      {/* Faixa Superior de Vantagens do Rodapé */}
      <div className="border-b border-border py-8 bg-muted/20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Download className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Download Instantâneo</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Liberação imediata no seu painel assim que o pagamento for confirmado.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Pagamento 100% Seguro</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Pague com PIX com desconto, Cartão de Crédito em até 6x ou Boleto bancário.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Garantia & Posse Perpétua</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Seus arquivos ficam salvos para sempre com downloads ilimitados na sua conta.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Links Institucionais e Informações */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-border pb-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
              <Package className="h-4 w-4" />
            </div>
            <span className="font-extrabold text-sm text-foreground">DigitalHub</span>
            <span className="text-muted-foreground">· E-commerce de Produtos Digitais</span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link href="/catalog" className="hover:text-primary transition-colors">
              Catálogo Completo
            </Link>
            <Link href="/catalog?categorySlug=e-books" className="hover:text-primary transition-colors">
              E-books
            </Link>
            <Link href="/catalog?categorySlug=cursos" className="hover:text-primary transition-colors">
              Cursos
            </Link>
            <Link href="/catalog?categorySlug=templates" className="hover:text-primary transition-colors">
              Templates
            </Link>
            <Link href="/my-downloads" className="hover:text-primary transition-colors">
              Área de Downloads
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <p>© {new Date().getFullYear()} DigitalHub Brasil. Todos os direitos reservados.</p>
          <p>Desenvolvido para o teste técnico Full Stack Júnior — Juntos Se Faz.</p>
        </div>
      </div>
    </footer>
  );
};
