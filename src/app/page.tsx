"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FileCode, Loader2, Terminal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { GeneratedFile } from "@/lib/types";
import { generateFileStructure } from "@/app/actions";
import { FileTree } from "@/components/file-tree";

export default function Home() {
  const [rawText, setRawText] = useState("");
  const [files, setFiles] = useState<GeneratedFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setFiles([]);

    const result = await generateFileStructure(rawText);

    if ("error" in result) {
      setError(result.error);
    } else {
      setFiles(result.files);
    }

    setIsLoading(false);
  };

  const exampleText = `
-- Create a table for users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed the users table with some data
INSERT INTO users (username, email) VALUES
('john_doe', 'john.doe@example.com'),
('jane_smith', 'jane.smith@example.com');
  `.trim();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-4 md:p-8 border-b bg-card">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
           <FileCode className="h-8 w-8 text-accent"/>
          <div>
            <h1 className="text-2xl font-bold font-headline">Code Structurer</h1>
            <p className="text-muted-foreground">
              Extract and organize SQL code from any text.
            </p>
          </div>
        </div>
      </header>
      <main className="grid md:grid-cols-2 gap-8 p-4 md:p-8 max-w-7xl mx-auto">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
            <CardDescription>
              Paste raw text containing SQL snippets.{" "}
              <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setRawText(exampleText)}>
                Try an example.
              </Button>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Textarea
              placeholder="e.g., 'Here is the SQL for our users table... CREATE TABLE users...'"
              className="min-h-[400px] font-code text-sm"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              disabled={isLoading}
            />
            <Button onClick={handleGenerate} disabled={isLoading || !rawText.trim()}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Generating..." : "Generate Structure"}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Generated Structure</CardTitle>
            <CardDescription>
              A simulated file structure based on your input.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {isLoading && (
              <div className="space-y-4 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-6 w-6" />
                    <Skeleton className="h-5 w-32" />
                  </div>
                  <Skeleton className="h-4 w-4" />
                </div>
                <div className="pl-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-36" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-48" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-40" />
                  </div>
                </div>
              </div>
            )}
            {!isLoading && <FileTree files={files} />}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
