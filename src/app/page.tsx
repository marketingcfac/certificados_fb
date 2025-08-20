'use client';
// PÁGINA INICIAL DA APLICAÇÃO
// Este arquivo renderiza a página principal, que inclui a barra de busca,
// o filtro de categorias e a grade de laboratórios.

import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LabCard } from '@/components/lab-card';
import { AppHeader } from '@/components/header';
import { LABS_DATA, LAB_CATEGORIES } from '@/lib/data';
import type { Lab } from '@/lib/types';
import { Search } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  // Estados para controlar a busca e o filtro de categoria.
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // `useMemo` é usado para otimização. A filtragem dos laboratórios só será
  // executada novamente se `searchQuery` ou `selectedCategory` mudarem.
  const filteredLabs = useMemo(() => {
    return LABS_DATA.filter((lab: Lab) => {
      // Condição 1: O laboratório corresponde à categoria selecionada?
      // Se "all" estiver selecionado, todos os laboratórios passam neste filtro.
      const matchesCategory =
        selectedCategory === 'all' || lab.category === selectedCategory;
      
      // Condição 2: O nome do laboratório corresponde à busca?
      // A busca não diferencia maiúsculas de minúsculas.
      const matchesSearch = lab.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      
      // O laboratório só é incluído se ambas as condições forem verdadeiras.
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto w-full max-w-7xl">
          {/* Seção de Filtros */}
          <div className="mb-8 flex flex-col items-center gap-4 md:flex-row">
            {/* Input de Busca */}
            <div className="relative w-full flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar laboratórios..."
                className="w-full rounded-full pl-10"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            {/* Seletor de Categoria */}
            <div className="w-full md:w-auto">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-full rounded-full md:w-[200px]">
                  <SelectValue placeholder="Filtrar por categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Categorias</SelectItem>
                  {/* Mapeia as categorias do arquivo de dados para as opções do seletor */}
                  {LAB_CATEGORIES.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Grid de Laboratórios */}
          {filteredLabs.length > 0 ? (
            // Se houver laboratórios filtrados, exibe a grade.
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredLabs.map(lab => (
                // Cada card é um link para a página de detalhes do laboratório.
                <Link key={lab.id} href={`/lab/${lab.id}`} passHref legacyBehavior>
                  <a className='h-full'>
                    <LabCard lab={lab} />
                  </a>
                </Link>
              ))}
            </div>
          ) : (
            // Se nenhum laboratório for encontrado, exibe uma mensagem.
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
              <h2 className="font-headline text-2xl font-semibold tracking-tight text-foreground">
                Nenhum Laboratório Encontrado
              </h2>
              <p className="mt-2 text-muted-foreground">
                Tente ajustar seus critérios de busca ou filtro.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
