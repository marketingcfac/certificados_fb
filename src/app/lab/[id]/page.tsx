'use client';
// PÁGINA DE DETALHES DO LABORATÓRIO
// Esta página exibe informações detalhadas sobre um laboratório específico.
// O ID do laboratório é pego da URL.

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { AppHeader } from '@/components/header';
import { LABS_DATA } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ExternalLink, BadgeCheck, CalendarClock, ShieldAlert, MapPin } from 'lucide-react';
import type { Certification } from '@/lib/types';
import { cn } from '@/lib/utils';
import { differenceInDays, isBefore, parseISO } from 'date-fns';
import { CardDescription } from '@/components/ui/card';

/**
 * @function getValidity
 * @description Calcula o status de validade de uma certificação. Lógica duplicada de `lab-card.tsx`
 * para manter o componente independente. Em uma aplicação maior, essa lógica poderia
 * ser movida para um arquivo de utilitários.
 */
const getValidity = (dateStr: string) => {
  const validUntil = parseISO(dateStr);
  const today = new Date();
  const daysUntilExpiry = differenceInDays(validUntil, today);

  if (isBefore(validUntil, today)) {
    return {
      status: 'Expirado',
      className: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-500/30',
      icon: ShieldAlert,
    };
  }
  if (daysUntilExpiry <= 90) {
    return {
      status: `Expira em ${daysUntilExpiry} dias`,
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-500/30',
      icon: CalendarClock,
    };
  }
  return {
    status: 'Válido',
    className: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-500/30',
    icon: BadgeCheck,
  };
};

/**
 * @component CertificationCard
 * @description Renderiza um card para uma única certificação na página de detalhes.
 */
const CertificationCard = ({ certification }: { certification: Certification }) => {
    const validity = getValidity(certification.validUntil);
    const ValidityIcon = validity.icon;
  
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50">
        <div className="mb-4 sm:mb-0">
          <p className="font-semibold text-foreground">{certification.name}</p>
          <div
            className={cn(
              'mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium',
              validity.className
            )}
          >
            <ValidityIcon className="h-4 w-4" />
            <span>{validity.status}</span>
          </div>
        </div>
        {/* O botão abre o link do certificado em uma nova aba. */}
        <Button asChild size="sm">
          <a href={certification.certificateUrl} target="_blank" rel="noopener noreferrer">
            Ver Certificado
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    );
  };

export default function LabDetailsPage() {
  // `useParams` hook do Next.js para obter os parâmetros da rota (neste caso, o ID).
  const params = useParams();
  const labId = params.id;
  
  // Encontra o laboratório correspondente no array de dados.
  const lab = LABS_DATA.find(l => l.id.toString() === labId);

  // Se o laboratório não for encontrado, exibe uma mensagem de erro.
  if (!lab) {
    return (
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex flex-1 items-center justify-center text-center">
          <div>
            <h1 className="text-2xl font-bold">Laboratório não encontrado</h1>
            <p className="text-muted-foreground">O laboratório que você está procurando não existe.</p>
            <Button asChild className="mt-4">
              <Link href="/">Voltar para a página inicial</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto w-full max-w-4xl">
          {/* Botão para voltar à página inicial */}
          <div className="mb-8">
            <Button asChild variant="outline">
              <Link href="/">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Voltar para a Lista
              </Link>
            </Button>
          </div>

          <Card>
            {/* Cabeçalho com Logo, Nome, Categoria e Localização */}
            <CardHeader className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <Image
                src={lab.logoUrl}
                alt={`Logo ${lab.name}`}
                width={128}
                height={128}
                className="rounded-lg border-2 border-white shadow-md"
                data-ai-hint={lab.dataAiHint}
              />
              <div className="flex-1">
                <Badge variant="secondary" className="mb-2">
                  {lab.category}
                </Badge>
                <CardTitle className="font-headline text-3xl">{lab.name}</CardTitle>
                <CardDescription className="mt-2 flex items-center justify-center gap-2 text-base md:justify-start">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{lab.location}</span>
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="mt-6">
              {/* Descrição do laboratório */}
              <div className="prose max-w-none text-foreground dark:prose-invert">
                <p>{lab.description}</p>
              </div>
              {/* Seção de Certificações */}
              <div className="mt-8">
                <h3 className="mb-4 text-xl font-semibold text-foreground">Certificações</h3>
                <div className="space-y-4">
                  {/* Mapeia todas as certificações do laboratório para o componente CertificationCard */}
                  {lab.certifications.map((cert, index) => (
                    <CertificationCard key={index} certification={cert} />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
