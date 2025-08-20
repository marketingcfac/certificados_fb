'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import type {Lab} from '@/lib/types';
import {BadgeCheck, CalendarClock, ShieldAlert, ExternalLink} from 'lucide-react';
import {cn} from '@/lib/utils';
import {differenceInDays, isBefore, parseISO} from 'date-fns';

type LabCardProps = {
  lab: Lab;
};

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

export function LabCard({lab}: LabCardProps) {
  const validity = getValidity(lab.validUntil);
  const ValidityIcon = validity.icon;

  const handleCertificateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(lab.certificateUrl, '_blank');
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex flex-row items-start gap-4 bg-muted/30 p-4">
        <Avatar className="h-16 w-16 border-2 border-white shadow-md">
          <AvatarImage src={lab.logoUrl} alt={`Logo ${lab.name}`} />
          <AvatarFallback>{lab.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{lab.name}</CardTitle>
          <CardDescription className="text-sm">
            {lab.certification}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <Badge variant="secondary">{lab.category}</Badge>
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-muted/30 p-4">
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
          className="h-8"
        >
          Ver Certificado
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
