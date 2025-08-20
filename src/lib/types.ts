export type LabCategory =
  | 'Ambiental'
  | 'Clínico'
  | 'Farmacêutico'
  | 'Teste de Materiais'
  | 'Segurança Alimentar';

export type Lab = {
  id: number;
  name: string;
  logoUrl: string;
  dataAiHint: string;
  certification: string;
  validUntil: string;
  category: LabCategory;
  certificateUrl: string;
  description: string;
};
