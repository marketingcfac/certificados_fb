'use client';
import {useState} from 'react';
import {Button} from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Textarea} from '@/components/ui/textarea';
import {getLabCategory} from '@/app/actions';
import {Lightbulb, Loader2, Sparkles} from 'lucide-react';

export function SmartCategorizationTool() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setResult(null);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const labName = formData.get('labName') as string;
    const certificationDetails = formData.get('certificationDetails') as string;

    try {
      const response = await getLabCategory({labName, certificationDetails});
      if (response.category) {
        setResult(response.category);
      } else {
        setError('Não foi possível determinar uma categoria.');
      }
    } catch (e) {
      setError('Ocorreu um erro inesperado. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      // Reset state on close
      setResult(null);
      setError(null);
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Lightbulb className="mr-2 h-4 w-4" />
          Categorização Inteligente
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="font-headline text-primary">
              Categorização Inteligente de Laboratório
            </DialogTitle>
            <DialogDescription>
              Insira os detalhes do laboratório abaixo e nossa IA sugerirá uma categoria.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="labName" className="text-right">
                Nome do Lab
              </Label>
              <Input
                id="labName"
                name="labName"
                required
                className="col-span-3"
                placeholder="Ex: Acme Ambiental"
              />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="certificationDetails" className="pt-2 text-right">
                Certificações
              </Label>
              <Textarea
                id="certificationDetails"
                name="certificationDetails"
                required
                className="col-span-3"
                placeholder="Ex: ISO 17025 para teste de qualidade da água"
              />
            </div>
          </div>

          {result && !isLoading && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-center">
              <h3 className="font-semibold text-green-800">
                Categoria Sugerida
              </h3>
              <p className="mt-1 flex items-center justify-center gap-2 text-2xl font-bold text-green-900">
                <Sparkles className="h-6 w-6 text-green-600" />
                {result}
              </p>
            </div>
          )}

          {error && !isLoading && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-center">
              <h3 className="font-semibold text-red-800">Erro</h3>
              <p className="mt-1 text-sm text-red-900">{error}</p>
            </div>
          )}

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Fechar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analisando...
                </>
              ) : (
                'Categorizar'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
