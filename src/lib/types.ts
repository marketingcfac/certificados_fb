// ARQUIVO DE TIPOS GLOBAIS
// Este arquivo define as estruturas de dados (tipos) que são usadas em toda a aplicação.
// Manter os tipos centralizados aqui ajuda a garantir consistência e a evitar erros.

/**
 * @typedef {string} LabCategory
 * @description Define as categorias possíveis para um laboratório.
 * Para adicionar uma nova categoria, basta adicioná-la à lista de strings.
 * Ex: | 'Nova Categoria';
 */
export type LabCategory =
  | 'Ambiental'
  | 'Clínico'
  | 'Farmacêutico'
  | 'Teste de Materiais'
  | 'Segurança Alimentar';

/**
 * @typedef {object} Certification
 * @description Representa uma única certificação de um laboratório.
 * @property {string} name - O nome da certificação (ex: "ISO/IEC 17025:2017").
 * @property {string} validUntil - A data de validade no formato "AAAA-MM-DD".
 * @property {string} certificateUrl - O link direto para o arquivo do certificado (PDF, etc.).
 */
export type Certification = {
  name: string;
  validUntil: string;
  certificateUrl: string;
};

/**
 * @typedef {object} Lab
 * @description Representa um laboratório e todas as suas informações.
 * @property {number} id - Um identificador numérico único para o laboratório.
 * @property {string} name - O nome do laboratório.
 * @property {string} logoUrl - A URL para a imagem do logotipo do laboratório.
 * @property {string} dataAiHint - Uma dica para IA de geração de imagem, caso o logo seja um placeholder.
 * @property {LabCategory} category - A categoria principal do laboratório.
 * @property {string} location - A cidade e o estado onde o laboratório está localizado.
 * @property {string} description - Uma breve descrição sobre o laboratório (usada na página de detalhes).
 * @property {Certification[]} certifications - Uma lista contendo todas as certificações do laboratório.
 */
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
