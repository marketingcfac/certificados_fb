// ARQUIVO CENTRAL DE DADOS
// Este arquivo contém os dados estáticos da aplicação, como a lista de categorias e os laboratórios.
// Para adicionar, remover ou modificar laboratórios, edite a constante `LABS_DATA` abaixo.

import type { Lab, LabCategory } from './types';

// Define as categorias de laboratório disponíveis para filtragem na página inicial.
// Se uma nova categoria for adicionada aqui, ela aparecerá automaticamente no seletor de filtro.
export const LAB_CATEGORIES: LabCategory[] = [
  'Ambiental',
  'Clínico',
  'Farmacêutico',
  'Teste de Materiais',
  'Segurança Alimentar',
];

// A lista principal de laboratórios. Cada objeto na lista representa um laboratório
// e deve seguir a estrutura definida em `src/lib/types.ts`.
export const LABS_DATA: Lab[] = [
  {
    id: 1,
    name: 'Veridia Labs',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'modern laboratory',
    category: 'Ambiental',
    location: 'São Paulo, SP',
    description: 'Veridia Labs é pioneira em testes ambientais, oferecendo análises abrangentes de água e solo. Comprometidos com a sustentabilidade e precisão.',
    certifications: [
      // A primeira certificação na lista é considerada a "principal" e será exibida em destaque no card.
      { name: 'ISO/IEC 17025:2017', validUntil: '2025-12-31', certificateUrl: 'https://example.com/certificate1-1.pdf' },
      { name: 'ISO 14001:2015', validUntil: '2026-05-20', certificateUrl: 'https://example.com/certificate1-2.pdf' },
    ]
  },
  {
    id: 2,
    name: 'Apex Clinical Diagnostics',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'medical research',
    category: 'Clínico',
    location: 'Rio de Janeiro, RJ',
    description: 'A Apex Clinical Diagnostics oferece uma vasta gama de testes de diagnóstico. Nossa tecnologia de ponta garante resultados rápidos e confiáveis para os pacientes.',
    certifications: [
      { name: 'CLIA Certified', validUntil: '2026-06-30', certificateUrl: 'https://example.com/certificate2.pdf' },
    ]
  },
  {
    id: 3,
    name: 'Innovate Pharma Solutions',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'pharmaceutical manufacturing',
    category: 'Farmacêutico',
    location: 'Campinas, SP',
    description: 'Na Innovate Pharma, aceleramos o desenvolvimento de medicamentos com nossos rigorosos testes de controle de qualidade e serviços de validação.',
    certifications: [
      { name: 'GMP Certified', validUntil: '2024-09-15', certificateUrl: 'https://example.com/certificate3-1.pdf' },
      { name: 'ISO 9001:2015', validUntil: '2025-02-10', certificateUrl: 'https://example.com/certificate3-2.pdf' },
      { name: 'FDA Registered', validUntil: '2027-01-01', certificateUrl: 'https://example.com/certificate3-3.pdf' },
    ]
  },
  {
    id: 4,
    name: 'Titan Materials Integrity',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'structural engineering',
    category: 'Teste de Materiais',
    location: 'Belo Horizonte, MG',
    description: 'A Titan Materials Integrity é especializada em testes de durabilidade e desempenho de materiais de construção e aeroespaciais. Garantimos segurança e longevidade.',
    certifications: [
      { name: 'A2LA Accredited', validUntil: '2025-08-01', certificateUrl: 'https://example.com/certificate4.pdf' },
    ]
  },
  {
    id: 5,
    name: 'AgriSafe Analytics',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'food science',
    category: 'Segurança Alimentar',
    location: 'Curitiba, PR',
    description: 'A AgriSafe Analytics garante a segurança da cadeia alimentar através de testes microbiológicos e químicos avançados para produtores e distribuidores de alimentos.',
    certifications: [
      { name: 'ISO 22000', validUntil: '2026-03-22', certificateUrl: 'https://example.com/certificate5.pdf' },
    ]
  },
  {
    id: 6,
    name: 'BioGeneTech',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'genetic research',
    category: 'Clínico',
    location: 'Porto Alegre, RS',
    description: 'A BioGeneTech está na vanguarda da pesquisa genética, oferecendo sequenciamento de DNA e análise para aplicações clínicas e de pesquisa.',
    certifications: [
      { name: 'CAP Accredited', validUntil: '2025-11-11', certificateUrl: 'https://example.com/certificate6-1.pdf' },
      { name: 'CLIA Certified', validUntil: '2026-07-18', certificateUrl: 'https://example.com/certificate6-2.pdf' },
    ]
  },
  {
    id: 7,
    name: 'AquaPure Environmental',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'water testing',
    category: 'Ambiental',
    location: 'Manaus, AM',
    description: 'Especializada em testes de qualidade da água, a AquaPure Environmental ajuda municípios e indústrias a cumprir os padrões regulatórios de segurança.',
    certifications: [
      { name: 'NELAP Certified', validUntil: '2024-10-05', certificateUrl: 'https://example.com/certificate7.pdf' },
    ]
  },
  {
    id: 8,
    name: 'DuraForm Materials Lab',
    logoUrl: 'https://placehold.co/100x100.png',
    dataAiHint: 'polymer science',
    category: 'Teste de Materiais',
    location: 'Salvador, BA',
    description: 'O DuraForm Materials Lab fornece testes mecânicos e térmicos abrangentes para plásticos e polímeros para diversas aplicações industriais.',
    certifications: [
      { name: 'ASTM Member', validUntil: '2027-01-19', certificateUrl: 'https://example.com/certificate8.pdf' },
    ]
  },
];
