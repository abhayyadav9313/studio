"use server";

import { autoNameSqlFiles } from "@/ai/flows/auto-name-sql-files";
import { extractSqlFromText } from "@/ai/flows/extract-sql-from-text";
import type { GeneratedFile } from "@/lib/types";

export async function generateFileStructure(
  rawText: string
): Promise<{ files: GeneratedFile[] } | { error: string }> {
  if (!rawText.trim()) {
    return { error: "Input text cannot be empty." };
  }

  try {
    const { sqlCodeSnippets } = await extractSqlFromText({ rawText });

    if (!sqlCodeSnippets || sqlCodeSnippets.length === 0) {
      return { error: "No SQL code snippets were found in the provided text." };
    }

    const filePromises = sqlCodeSnippets.map(async (snippet) => {
      try {
        const { fileName } = await autoNameSqlFiles({ sqlCode: snippet });
        const finalName = fileName.endsWith(".sql") ? fileName : `${fileName}.sql`;
        return {
          name: finalName,
          content: snippet,
        };
      } catch (e) {
        console.error("Failed to name a SQL file:", e);
        // If naming fails for one snippet, create a fallback name
        return {
          name: `untitled_${Date.now()}.sql`,
          content: snippet,
        };
      }
    });

    const files = await Promise.all(filePromises);

    return { files };
  } catch (error) {
    console.error("An error occurred during file structure generation:", error);
    return {
      error:
        "An unexpected error occurred while processing the text. Please check the AI service status or your input.",
    };
  }
}
