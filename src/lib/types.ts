export type LabCategory =
  | 'Environmental'
  | 'Clinical'
  | 'Pharmaceutical'
  | 'Materials Testing'
  | 'Food Safety';

export type Lab = {
  id: number;
  name: string;
  logoUrl: string;
  dataAiHint: string;
  certification: string;
  validUntil: string;
  category: LabCategory;
};
