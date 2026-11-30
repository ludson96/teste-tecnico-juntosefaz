import React from 'react';
import { Package, ShieldCheck, Download, CreditCard } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-card text-muted-foreground mt-auto">
      <div className="container mx-auto px-4 py-6">
        {/* Linha Principal: Logo à Esquerda e Pilares Compactos à Direita */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-border">
          {/* Logo e Nome da Plataforma à Esquerda */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="h-9 w-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
              <Package className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base text-foreground leading-tight">DigitalHub</span>
              <span className="text-xs text-muted-foreground">E-commerce de Produtos Digitais</span>
            </div>
          </div>

          {/* Pilares Compactos à Direita */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8 w-full lg:w-auto">
            {/* Download Instantâneo */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Download className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-foreground">Download Instantâneo</span>
                <span className="text-[11px] text-muted-foreground">Acesso imediato no painel</span>
              </div>
            </div>

            {/* Pagamento Seguro */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                <CreditCard className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-foreground">Pagamento 100% Seguro</span>
                <span className="text-[11px] text-muted-foreground">PIX, Boleto e Cartão em até 6x</span>
              </div>
            </div>

            {/* Acesso Vitalício */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-foreground">Acesso Vitalício</span>
                <span className="text-[11px] text-muted-foreground">Posse definitiva dos arquivos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright e Informações */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <p>© {new Date().getFullYear()} DigitalHub Brasil. Todos os direitos reservados.</p>
          <p>Desenvolvido para o teste técnico Full Stack Júnior — Juntos Se Faz.</p>
        </div>
      </div>
    </footer>
  );
};
