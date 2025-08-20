// COMPONENTE DO CABEÇALHO
// Este componente renderiza o cabeçalho fixo no topo da página.
// Inclui o logotipo e o botão de contato.

import React from 'react';
import { Button } from '@/components/ui/button';

/**
 * @component Logo
 * @description Renderiza o logotipo da empresa e o nome.
 * O SVG é embutido para um carregamento mais rápido e para permitir a estilização via CSS.
 */
const Logo = () => (
    <div className="flex items-center gap-3">
      <svg
        width="44"
        height="44"
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M48 25C48 37.7025 37.7025 48 25 48C12.2975 48 2 37.7025 2 25C2 12.2975 12.2975 2 25 2C37.7025 2 48 12.2975 48 25Z"
          stroke="#1C1553" // Cor primária do tema.
          strokeWidth="3"
        />
        <path
          d="M21.0625 15.25L32.8125 15.25L32.8125 23.9375"
          stroke="#DF6345" // Cor de destaque do tema.
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.1875 34.75L32.8125 15.25"
          stroke="#DF6345" // Cor de destaque do tema.
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col">
        {/* As cores são definidas inline para garantir que correspondam exatamente ao design, mas poderiam ser movidas para o CSS. */}
        <span className="font-headline text-2xl font-bold" style={{ color: '#1C1553' }}>
          Cardoso Freire
        </span>
        <span className="text-xs font-medium tracking-widest" style={{ color: '#5E5E5E' }}>
          ADVOCACIA E CONSULTORIA
        </span>
      </div>
    </div>
  );

/**
 * @component AppHeader
 * @description O componente principal do cabeçalho que agrega o Logo e os botões de ação.
 */
export function AppHeader() {
  return (
    // O cabeçalho é fixo (`sticky`) e tem um efeito de desfoque de fundo para um visual moderno.
    <header className="sticky top-0 z-10 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-24 items-center justify-between">
        <Logo />
        {/* O botão "special" usa a cor de destaque (accent) definida no `tailwind.config.ts`. */}
        <Button variant="special" size="lg">
          Falar com Especialista
        </Button>
      </div>
    </header>
  );
}
