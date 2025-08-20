export type LabCategory =
  | 'Ambiental'
  | 'Clínico'
  | 'Farmacêutico'
  | 'Teste de Materiais'
  | 'Segurança Alimentar';

export type Certification = {
  name: string;
  validUntil: string;
  certificateUrl: string;
};

export type Lab = {
  id: number;
  name: string;
  logoUrl: string;
  dataAiHint: string;
  category: LabCategory;
  location: string;
  description: string;
  certifications: Certification[];
};
