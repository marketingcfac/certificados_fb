'use client';
// COMPONENTE DO CARD DE LABORATÓRIO
// Este componente renderiza um único card na grade da página inicial.
// Ele exibe a certificação principal e um accordion para as demais.

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Lab, Certification } from '@/lib/types';
import { BadgeCheck, CalendarClock, ShieldAlert, ExternalLink, PlusCircle, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { differenceInDays, isBefore, parseISO } from 'date-fns';

type LabCardProps = {
  lab: Lab;
};

/**
 * @function getValidity
 * @description Calcula o status de validade de uma certificação com base na data de expiração.
 * @param {string} dateStr - A data de validade no formato "AAAA-MM-DD".
 * @returns {object} - Um objeto contendo o status, a classe de estilo e o ícone apropriado.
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
      status: `Expira em ${daysUntilExpiry}d`,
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
 * @component CertificationRow
 * @description Renderiza uma única linha de certificação dentro do accordion.
 */
const CertificationRow = ({ certification, category }: { certification: Certification, category: string }) => {
  const validity = getValidity(certification.validUntil);
  const ValidityIcon = validity.icon;

  const handleCertificateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Impede que o clique no botão acione o link do card principal.
    window.open(certification.certificateUrl, '_blank');
  };

  return (
    <div className="flex items-start justify-between py-3">
      <div className="flex-1 pr-4">
        <p className="font-medium text-sm leading-tight">{certification.name}</p>
        <Badge variant="secondary" className="mt-2">{category}</Badge>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div
            className={cn(
                'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium',
                validity.className
            )}
            >
            <ValidityIcon className="h-4 w-4" />
            <span>{validity.status}</span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCertificateClick}
          className="h-8 text-muted-foreground"
          aria-label={`Ver certificado para ${certification.name}`}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export function LabCard({ lab }: LabCardProps) {
  // A primeira certificação da lista é a principal.
  const mainCertification = lab.certifications[0];
  // As demais certificações serão exibidas no accordion.
  const otherCertifications = lab.certifications.slice(1);
  const validity = getValidity(mainCertification.validUntil);
  const ValidityIcon = validity.icon;

  // Impede a navegação quando o usuário clica em elementos interativos dentro do card.
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button, [data-radix-collection-item]')) {
      e.preventDefault();
    }
  };
  
  // Abre o certificado principal em uma nova aba.
  const handleMainCertificateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(mainCertification.certificateUrl, '_blank');
  };

  return (
    <Card onClick={handleCardClick} className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Cabeçalho do Card: Logo, Nome do Laboratório e Localização */}
      <CardHeader className="flex flex-row items-start gap-4 bg-muted/30 p-4">
        <Avatar className="h-16 w-16 border-2 border-white shadow-md">
          <AvatarImage src={lab.logoUrl} alt={`Logo ${lab.name}`} />
          <AvatarFallback>{lab.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{lab.name}</CardTitle>
          <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {lab.location}
          </CardDescription>
        </div>
      </CardHeader>
      
      {/* Conteúdo do Card: Certificação Principal */}
      <CardContent className="flex-1 p-4 pb-2">
        <div className="mb-4">
            <p className="text-sm font-semibold text-foreground">{mainCertification.name}</p>
             <Badge variant="secondary" className="mt-2">{lab.category}</Badge>
        </div>
        <div className="flex justify-between items-center mb-2">
            <div
                className={cn(
                    'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium',
                    validity.className
                )}
                >
                <ValidityIcon className="h-4 w-4" />
                <span>{validity.status}</span>
            </div>
            {/* Ícone para ver o certificado principal */}
            <Button
              size="sm"
              variant="ghost"
              onClick={handleMainCertificateClick}
              className="h-8 text-muted-foreground"
              aria-label={`Ver certificado para ${mainCertification.name}`}
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
        </div>
      </CardContent>

      {/* Rodapé do Card: Accordion para outras certificações */}
      <CardFooter className="flex-col items-start p-0 pb-4">
        {otherCertifications.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b-0">
              <AccordionTrigger className="px-4 py-2 text-sm font-semibold text-primary hover:no-underline [&[data-state=open]>svg]:hidden">
                <div className="flex items-center gap-2">
                   <PlusCircle className="h-4 w-4" />
                    + Ver todas as certificações ({otherCertifications.length})
                </div>
              </AccordionTrigger>
              <AccordionContent className="bg-muted/50 px-4 pb-2">
                <div className="divide-y divide-border">
                  {otherCertifications.map((cert, index) => (
                    <CertificationRow key={index} certification={cert} category={lab.category} />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ) : (
          // Adiciona um espaço vazio se não houver outras certificações, para manter a altura do card.
          <div className="h-4"></div> 
        )}
      </CardFooter>
    </Card>
  );
}
