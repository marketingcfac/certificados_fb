import type { Lab, LabCategory } from './types';

export const LAB_CATEGORIES: LabCategory[] = [
  'Ambiental',
  'Clínico',
  'Farmacêutico',
  'Teste de Materiais',
  'Segurança Alimentar',
];

export const LABS_DATA: Lab[] = [
  {
    id: 1,
    name: 'Veridia Labs',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'modern laboratory',
    certification: 'ISO/IEC 17025:2017',
    validUntil: '2025-12-31',
    category: 'Ambiental',
    certificateUrl: 'https://example.com/certificate1.pdf',
    description: 'Veridia Labs é pioneira em testes ambientais, oferecendo análises abrangentes de água e solo. Comprometidos com a sustentabilidade e precisão.'
  },
  {
    id: 2,
    name: 'Apex Clinical Diagnostics',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'medical research',
    certification: 'CLIA Certified',
    validUntil: '2026-06-30',
    category: 'Clínico',
    certificateUrl: 'https://example.com/certificate2.pdf',
    description: 'A Apex Clinical Diagnostics oferece uma vasta gama de testes de diagnóstico. Nossa tecnologia de ponta garante resultados rápidos e confiáveis para os pacientes.'
  },
  {
    id: 3,
    name: 'Innovate Pharma Solutions',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'pharmaceutical manufacturing',
    certification: 'GMP Certified',
    validUntil: '2024-09-15',
    category: 'Farmacêutico',
    certificateUrl: 'https://example.com/certificate3.pdf',
    description: 'Na Innovate Pharma, aceleramos o desenvolvimento de medicamentos com nossos rigorosos testes de controle de qualidade e serviços de validação.'
  },
  {
    id: 4,
    name: 'Titan Materials Integrity',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'structural engineering',
    certification: 'A2LA Accredited',
    validUntil: '2025-08-01',
    category: 'Teste de Materiais',
    certificateUrl: 'https://example.com/certificate4.pdf',
    description: 'A Titan Materials Integrity é especializada em testes de durabilidade e desempenho de materiais de construção e aeroespaciais. Garantimos segurança e longevidade.'
  },
  {
    id: 5,
    name: 'AgriSafe Analytics',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'food science',
    certification: 'ISO 22000',
    validUntil: '2026-03-22',
    category: 'Segurança Alimentar',
    certificateUrl: 'https://example.com/certificate5.pdf',
    description: 'A AgriSafe Analytics garante a segurança da cadeia alimentar através de testes microbiológicos e químicos avançados para produtores e distribuidores de alimentos.'
  },
  {
    id: 6,
    name: 'BioGeneTech',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'genetic research',
    certification: 'CAP Accredited',
    validUntil: '2025-11-11',
    category: 'Clínico',
    certificateUrl: 'https://example.com/certificate6.pdf',
    description: 'A BioGeneTech está na vanguarda da pesquisa genética, oferecendo sequenciamento de DNA e análise para aplicações clínicas e de pesquisa.'
  },
  {
    id: 7,
    name: 'AquaPure Environmental',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'water testing',
    certification: 'NELAP Certified',
    validUntil: '2024-10-05',
    category: 'Ambiental',
    certificateUrl: 'https://example.com/certificate7.pdf',
    description: 'Especializada em testes de qualidade da água, a AquaPure Environmental ajuda municípios e indústrias a cumprir os padrões regulatórios de segurança.'
  },
  {
    id: 8,
    name: 'DuraForm Materials Lab',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'polymer science',
    certification: 'ASTM Member',
    validUntil: '2027-01-19',
    category: 'Teste de Materiais',
    certificateUrl: 'https://example.com/certificate8.pdf',
    description: 'O DuraForm Materials Lab fornece testes mecânicos e térmicos abrangentes para plásticos e polímeros para diversas aplicações industriais.'
  },
];
