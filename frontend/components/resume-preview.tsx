"use client"

import { ScrollArea } from "@/components/ui/scroll-area"

interface ResumePreviewProps {
  content: string
}

export function ResumePreview({ content }: ResumePreviewProps) {
  return (
    <div className="border rounded-lg bg-white">
      <ScrollArea className="h-[500px] w-full">
        <div className="p-6 space-y-4">
          <pre className="whitespace-pre-wrap text-sm font-mono leading-relaxed">{content}</pre>
        </div>
      </ScrollArea>
    </div>
  )
}
