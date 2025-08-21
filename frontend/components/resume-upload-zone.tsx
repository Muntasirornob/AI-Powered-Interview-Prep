"use client"

import type React from "react"

import { useCallback, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, AlertCircle } from "lucide-react"

interface ResumeUploadZoneProps {
  onFileUpload: (file: File) => void
}

export function ResumeUploadZone({ onFileUpload }: ResumeUploadZoneProps) {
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

  const validateFile = (file: File): string | null => {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]

    if (file.size > maxSize) {
      return "File size must be less than 10MB"
    }

    if (!allowedTypes.includes(file.type)) {
      return "Please upload a PDF, DOC, DOCX, or TXT file"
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

      const file = files[0]
      const validationError = validateFile(file)

      if (validationError) {
        setError(validationError)
        return
      }

      onFileUpload(file)
    },
    [onFileUpload],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError(null)
      const files = e.target.files
      if (!files || files.length === 0) return

      const file = files[0]
      const validationError = validateFile(file)

      if (validationError) {
        setError(validationError)
        return
      }

      onFileUpload(file)
    },
    [onFileUpload],
  )

  return (
    <Card className="w-full max-w-2xl">
      <CardContent className="p-8">
        <div
          className={`
            border-2 border-dashed rounded-lg p-12 text-center transition-colors
            ${isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Upload className="h-8 w-8 text-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Upload your Resume to continue</h3>
              <p className="text-muted-foreground">Drag and drop your resume here, or click to browse</p>
              <p className="text-sm text-muted-foreground">Supports PDF, DOC, DOCX, and TXT files up to 10MB</p>
            </div>

            {error && (
              <div className="flex items-center justify-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="space-y-3">
              <input
                type="file"
                id="resume-upload"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileSelect}
              />
              <label htmlFor="resume-upload">
                <Button asChild className="cursor-pointer">
                  <span>
                    <FileText className="h-4 w-4 mr-2" />
                    Choose File
                  </span>
                </Button>
              </label>
            </div>

            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                PDF
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                DOC
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                DOCX
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                TXT
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
