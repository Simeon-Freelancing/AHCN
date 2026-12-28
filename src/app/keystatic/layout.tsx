import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { editorEnabled } from "@/lib/editor";
import { Editor } from "./editor";

export const metadata = { title: "Edit the ACHN website", robots: { index: false, follow: false } };

export default function Layout({ children }: { children: ReactNode }) {
  if (!editorEnabled) notFound();
  return (
    <html lang="en">
      <body>
        <Editor />
        {children}
      </body>
    </html>
  );
}
