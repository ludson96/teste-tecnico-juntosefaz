'use client';

import React, { useEffect, useState } from 'react';
import { Server, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function RenderNoticeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já visualizou o aviso nesta sessão
    const dismissed = sessionStorage.getItem('digitalhub_render_notice_dismissed');
    if (!dismissed) {
      setIsOpen(true);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem('digitalhub_render_notice_dismissed', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-300">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-lg bg-card text-card-foreground border border-border rounded-2xl p-6 sm:p-7 shadow-2xl transition-all duration-300 scale-100"
      >
        {/* Header com Ícone */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-900/60 shadow-xs">
            <Server className="h-6 w-6 animate-pulse" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Clock className="h-3 w-3" /> Inicialização do Backend
              </span>
            </div>
            <h2 id="modal-title" className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
              Aviso ao Avaliador & Visitante
            </h2>
          </div>
        </div>

        {/* Conteúdo / Explicação */}
        <div className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p>
            A API deste projeto está hospedada no plano gratuito do <strong className="text-foreground">Render</strong>. Por padrão da plataforma, instâncias gratuitas entram em modo de suspensão (<em>spin-down</em>) após períodos de inatividade.
          </p>

          <div className="bg-muted/60 border border-border/80 rounded-xl p-3.5 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1 text-foreground/90">
              <p className="font-semibold text-foreground">
                Tempo estimado de despertar: ~1 a 2 minutos
              </p>
              <p className="text-muted-foreground leading-normal">
                Na primeira requisição (produtos, categorias ou login), a resposta pode demorar alguns instantes enquanto o servidor sobe. Uma vez ativo, todas as requisições serão instantâneas.
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé / Ação */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-border">
          <Button
            onClick={handleDismiss}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg shadow-sm transition-all"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Entendi, prosseguir
          </Button>
        </div>
      </div>
    </div>
  );
}
