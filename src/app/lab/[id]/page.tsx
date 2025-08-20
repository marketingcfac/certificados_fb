'use client';
import {useParams} from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {AppHeader} from '@/components/header';
import {LABS_DATA} from '@/lib/data';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import {ChevronLeft, ExternalLink} from 'lucide-react';

export default function LabDetailsPage() {
  const params = useParams();
  const labId = params.id;
  const lab = LABS_DATA.find(l => l.id.toString() === labId);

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
          <div className="mb-8">
            <Button asChild variant="outline">
              <Link href="/">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Voltar para a Lista
              </Link>
            </Button>
          </div>
          <Card>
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
                <p className="text-muted-foreground">{lab.certification}</p>
              </div>
            </CardHeader>
            <CardContent className="mt-6">
              <div className="prose max-w-none text-foreground dark:prose-invert">
                <p>{lab.description}</p>
              </div>
              <div className="mt-8 text-center">
                <Button asChild>
                  <a href={lab.certificateUrl} target="_blank" rel="noopener noreferrer">
                    Ver Certificado
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
