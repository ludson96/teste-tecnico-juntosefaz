import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-muted/40 py-8 text-sm text-muted-foreground mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-foreground">DigitalHub — Plataforma de Produtos Digitais</p>
          <p className="text-xs">Desenvolvido para o teste técnico Full Stack Júnior — Juntos Se Faz.</p>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} DigitalHub. Pagamentos em ambiente de teste seguro (Sandbox).
        </p>
      </div>
    </footer>
  );
};
