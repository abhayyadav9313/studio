"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Folder, FileCode, ChevronRight, Files } from "lucide-react";
import type { GeneratedFile } from "@/lib/types";
import { useState } from "react";

interface FileTreeProps {
  files: GeneratedFile[];
}

export function FileTree({ files }: FileTreeProps) {
  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8 rounded-lg border-2 border-dashed">
        <Files className="h-10 w-10 mb-4" />
        <p className="font-medium">No files generated yet</p>
        <p className="text-sm">Your generated file structure will appear here.</p>
      </div>
    );
  }

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="item-1"
      className="w-full"
    >
      <AccordionItem value="item-1" className="border-none">
        <AccordionTrigger className="hover:no-underline rounded-md hover:bg-muted/50 px-2">
          <div className="flex items-center gap-2">
            <Folder className="text-accent h-5 w-5" />
            <span className="font-medium">Generated Files</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-4 pt-2">
          <div className="space-y-1">
            {files.map((file, index) => (
              <FileItem key={index} file={file} />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function FileItem({ file }: { file: GeneratedFile }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="space-y-2">
      <div className="flex items-center gap-2">
        <CollapsibleTrigger asChild>
          <button className="flex items-center gap-2 text-sm w-full text-left p-1.5 rounded-md hover:bg-muted/50 focus:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            <ChevronRight
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                isOpen ? "rotate-90" : ""
              }`}
            />
            <FileCode className="h-4 w-4 shrink-0 text-primary" />
            <span className="font-code truncate">{file.name}</span>
          </button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="pl-6">
          <pre className="font-code text-xs p-4 bg-muted/50 rounded-md overflow-x-auto border">
            <code>{file.content}</code>
          </pre>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
