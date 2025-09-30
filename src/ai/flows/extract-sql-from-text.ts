'use server';
/**
 * @fileOverview Extracts SQL code snippets from raw text.
 *
 * - extractSqlFromText - A function that extracts SQL code snippets from raw text.
 * - ExtractSqlFromTextInput - The input type for the extractSqlFromText function.
 * - ExtractSqlFromTextOutput - The return type for the extractSqlFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractSqlFromTextInputSchema = z.object({
  rawText: z.string().describe('The raw text containing SQL code snippets.'),
});
export type ExtractSqlFromTextInput = z.infer<typeof ExtractSqlFromTextInputSchema>;

const ExtractSqlFromTextOutputSchema = z.object({
  sqlCodeSnippets: z
    .array(z.string())
    .describe('An array of extracted SQL code snippets.'),
});
export type ExtractSqlFromTextOutput = z.infer<typeof ExtractSqlFromTextOutputSchema>;

export async function extractSqlFromText(input: ExtractSqlFromTextInput): Promise<ExtractSqlFromTextOutput> {
  return extractSqlFromTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractSqlFromTextPrompt',
  input: {schema: ExtractSqlFromTextInputSchema},
  output: {schema: ExtractSqlFromTextOutputSchema},
  prompt: `You are a code extraction expert. You will extract all SQL code snippets from the given raw text.

Raw Text: {{{rawText}}}

Extracted SQL Code Snippets:`,
});

const extractSqlFromTextFlow = ai.defineFlow(
  {
    name: 'extractSqlFromTextFlow',
    inputSchema: ExtractSqlFromTextInputSchema,
    outputSchema: ExtractSqlFromTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
