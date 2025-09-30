'use server';
/**
 * @fileOverview This file contains the Genkit flow for automatically naming SQL files
 * based on their content, specifically looking for SQL commands like 'CREATE TABLE'.
 *
 * @module auto-name-sql-files
 * - `autoNameSqlFiles`: Asynchronous function to generate a file name from SQL code.
 * - `AutoNameSqlFilesInput`: Input type for the `autoNameSqlFiles` function, representing the SQL code.
 * - `AutoNameSqlFilesOutput`: Output type for the `autoNameSqlFiles` function, representing the generated file name.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoNameSqlFilesInputSchema = z.object({
  sqlCode: z
    .string()
    .describe('The SQL code from which to generate a file name.'),
});
export type AutoNameSqlFilesInput = z.infer<typeof AutoNameSqlFilesInputSchema>;

const AutoNameSqlFilesOutputSchema = z.object({
  fileName: z.string().describe('The generated file name for the SQL code.'),
});
export type AutoNameSqlFilesOutput = z.infer<typeof AutoNameSqlFilesOutputSchema>;

/**
 * @param {AutoNameSqlFilesInput} input - The input object containing the SQL code.
 * @returns {Promise<AutoNameSqlFilesOutput>} - A promise that resolves to the generated file name.
 */
export async function autoNameSqlFiles(input: AutoNameSqlFilesInput): Promise<AutoNameSqlFilesOutput> {
  return autoNameSqlFilesFlow(input);
}

const autoNameSqlFilesPrompt = ai.definePrompt({
  name: 'autoNameSqlFilesPrompt',
  input: {schema: AutoNameSqlFilesInputSchema},
  output: {schema: AutoNameSqlFilesOutputSchema},
  prompt: `You are a filename generator for SQL files. Examine the following SQL code and
      create a descriptive filename for it. The filename should be short and use snake_case.
      If the SQL code contains a CREATE TABLE statement, name the file after the table being created.
      If the SQL code contains other statements, name the file descriptively based on the commands.

      SQL code: {{{sqlCode}}}

      Filename:`, // No handlebars code inside
});

const autoNameSqlFilesFlow = ai.defineFlow(
  {
    name: 'autoNameSqlFilesFlow',
    inputSchema: AutoNameSqlFilesInputSchema,
    outputSchema: AutoNameSqlFilesOutputSchema,
  },
  async input => {
    const {output} = await autoNameSqlFilesPrompt(input);
    return {
      fileName: output!.fileName,
    };
  }
);
