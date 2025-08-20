'use client';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredLabs = useMemo(() => {
    return LABS_DATA.filter((lab: Lab) => {
      const matchesCategory =
        selectedCategory === 'all' || lab.category === selectedCategory;
      const matchesSearch = lab.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 flex flex-col items-center gap-4 md:flex-row">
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
                  {LAB_CATEGORIES.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredLabs.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredLabs.map(lab => (
                <Link key={lab.id} href={`/lab/${lab.id}`} passHref legacyBehavior>
                  <a className='h-full'>
                    <LabCard lab={lab} />
                  </a>
                </Link>
              ))}
            </div>
          ) : (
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
