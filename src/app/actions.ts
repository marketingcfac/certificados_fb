'use server';

import {
  categorizeLabs,
  type CategorizeLabsInput,
  type CategorizeLabsOutput,
} from '@/ai/flows/categorize-labs';

export async function getLabCategory(
  input: CategorizeLabsInput
): Promise<CategorizeLabsOutput> {
  try {
    const result = await categorizeLabs(input);
    return result;
  } catch (error) {
    console.error('Error in getLabCategory server action:', error);
    throw new Error('Failed to categorize lab.');
  }
}
