"use client"

import type React from "react"

import { useCallback, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, ImageIcon, FileText, FileSpreadsheet, AlertCircle, RefreshCw } from "lucide-react"

interface CompanyUploadZoneProps {
  onFileUpload: (files: File[]) => void
  isExtracting?: boolean
}

export function CompanyUploadZone({ onFileUpload, isExtracting = false }: CompanyUploadZoneProps) {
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
    const maxSize = 25 * 1024 * 1024 // 25MB per file
    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
    ]

    for (const file of files) {
      if (file.size > maxSize) {
        return `File "${file.name}" is too large. Maximum size is 25MB.`
      }

      if (!allowedTypes.includes(file.type)) {
        return `File "${file.name}" is not supported. Please upload PNG, JPG, PDF, or Excel files.`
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

  if (isExtracting) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="border-2 border-dashed border-primary/50 rounded-lg p-12 text-center bg-primary/5">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <RefreshCw className="h-8 w-8 text-primary animate-spin" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Extracting Companies...</h3>
                <p className="text-muted-foreground">AI is analyzing your files to extract company information</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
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
              <h3 className="text-xl font-semibold">Drop your application files here</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Drop your application screenshots, PDFs, or Excel sheets here to extract companies you applied for
              </p>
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
                id="company-upload"
                className="hidden"
                accept=".png,.jpg,.jpeg,.pdf,.xlsx,.xls"
                multiple
                onChange={handleFileSelect}
              />
              <label htmlFor="company-upload">
                <Button asChild className="cursor-pointer">
                  <span>Select files manually</span>
                </Button>
              </label>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                <span>PNG, JPG</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span>PDF</span>
              </div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4" />
                <span>Excel</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">Maximum file size: 25MB per file</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
