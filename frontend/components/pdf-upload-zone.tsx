"use client"

import type React from "react"

import { useCallback, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, AlertCircle } from "lucide-react"

interface PDFUploadZoneProps {
  onFileUpload: (files: File[]) => void
}

export function PDFUploadZone({ onFileUpload }: PDFUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const validateFiles = (files: File[]): string | null => {
    const maxSize = 15 * 1024 * 1024 // 15MB per file
    const allowedTypes = ["application/pdf"]

    for (const file of files) {
      if (file.size > maxSize) {
        return `File "${file.name}" is too large. Maximum size is 15MB.`
      }

      if (!allowedTypes.includes(file.type)) {
        return `File "${file.name}" is not a PDF. Please upload only PDF files.`
      }
    }

    return null
  }

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      setError(null)

      const files = Array.from(e.dataTransfer.files)
      if (files.length === 0) return

      const validationError = validateFiles(files)
      if (validationError) {
        setError(validationError)
        return
      }

      onFileUpload(files)
    },
    [onFileUpload],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError(null)
      const files = e.target.files
      if (!files || files.length === 0) return

      const fileArray = Array.from(files)
      const validationError = validateFiles(fileArray)
      if (validationError) {
        setError(validationError)
        return
      }

      onFileUpload(fileArray)
    },
    [onFileUpload],
  )

  return (
    <Card>
      <CardContent className="p-6">
        <div
          className={`
            border-2 border-dashed rounded-lg p-8 text-center transition-colors
            ${isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Upload className="h-6 w-6 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Upload Interview Materials</h3>
              <p className="text-muted-foreground">Drop your PDF files here (notes, guides, previous questions)</p>
            </div>

            {error && (
              <div className="flex items-center justify-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg max-w-md mx-auto">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="space-y-3">
              <input
                type="file"
                id="pdf-upload"
                className="hidden"
                accept=".pdf"
                multiple
                onChange={handleFileSelect}
              />
              <label htmlFor="pdf-upload">
                <Button asChild className="cursor-pointer">
                  <span>
                    <FileText className="h-4 w-4 mr-2" />
                    Select PDF Files
                  </span>
                </Button>
              </label>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>PDF files only • Max 15MB per file</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
