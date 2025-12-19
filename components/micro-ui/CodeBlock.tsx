import React from "react";

export default function CodeBlock({ code, language }: { code: string; language?: string }) {
  return (
    <pre className="rounded-md border bg-muted p-4 overflow-x-auto text-xs md:text-sm">
      <code data-lang={language}>{code}</code>
    </pre>
  );
}
