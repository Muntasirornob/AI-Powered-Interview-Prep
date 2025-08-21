"use client"

import { useState,useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Plus, Save, FileText, ImageIcon, FileSpreadsheet } from "lucide-react"
import { CompanyUploadZone } from "@/components/company-upload-zone"
import { CompanyTable } from "@/components/company-table"

export interface CompanyData {
  id: string
  companyName: string
  role: string
  source: string
  applicationDate: string
  status: "Applied" | "Interviewing" | "Rejected" | "Offer" | "Ghosted"
}

interface UploadedFile {
  name: string
  type: string
  size: number
}

export default function CompanyExtractorPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [companies, setCompanies] = useState<CompanyData[]>([])
  const [isExtracting, setIsExtracting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Fetch companies helper function
  const fetchCompanies = async () => {
    const response = await fetch("http://localhost:8000/company-extractor/list?user_id=1")
    const result = await response.json()
    // Map backend fields to frontend CompanyData interface
    const loadedCompanies = result.data.map((item: any) => ({
      id: item.id,
      companyName: item.company,
      role: item.role,
      source: item.platform,
      applicationDate: item.date_applied,
      status: "Applied", // or use item.status if you add it to your backend
    }))
    setCompanies(loadedCompanies)
  }

  useEffect(() => {
    fetchCompanies()
  }, [])

  const handleFileUpload = async (files: File[]) => {
    setIsExtracting(true)

    const fileInfo = files.map((file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
    }))
    setUploadedFiles((prev) => [...prev, ...fileInfo])

  try {
    const formData = new FormData()
    formData.append("file", files[0])         // 1st file only
    formData.append("user_id", "1")           // static for now; replace with JWT later

    const response = await fetch("http://localhost:8000/company-extractor/extract", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Upload failed")
    }

    const result = await response.json()
    console.log("Extraction result:", result)
    await fetchCompanies()
  } catch (err) {
    console.error("Upload error:", err)
    alert("Failed to extract job data.")
  } finally {
    setIsExtracting(false)
  }
}



  const handleAddRow = () => {
    const newCompany: CompanyData = {
      id: Date.now().toString(),
      companyName: "",
      role: "",
      source: "",
      applicationDate: new Date().toISOString().split("T")[0],
      status: "Applied",
    }
    setCompanies((prev) => [...prev, newCompany])
  }

  const handleUpdateCompany = (id: string, field: keyof CompanyData, value: string) => {
    setCompanies((prev) => prev.map((company) => (company.id === id ? { ...company, [field]: value } : company)))
  }

  const handleDeleteCompany = (id: string) => {
    setCompanies((prev) => prev.filter((company) => company.id !== id))
  }

  const handleSaveAll = async () => {
    setIsSaving(true)

    // Simulate save process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSaving(false)
    // Show success message or redirect
    alert("Companies saved successfully!")
  }

  const getFileIcon = (type: string) => {
    if (type.includes("image")) return <ImageIcon className="h-4 w-4" />
    if (type.includes("pdf")) return <FileText className="h-4 w-4" />
    if (type.includes("spreadsheet") || type.includes("excel")) return <FileSpreadsheet className="h-4 w-4" />
    return <FileText className="h-4 w-4" />
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-800"
      case "Interviewing":
        return "bg-yellow-100 text-yellow-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      case "Offer":
        return "bg-green-100 text-green-800"
      case "Ghosted":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Company Extractor</h1>
        <p className="text-muted-foreground">
          Upload your application screenshots, PDFs, or Excel sheets to automatically extract and track companies you've
          applied to.
        </p>
      </div>

      {/* Upload Area */}
      <CompanyUploadZone onFileUpload={handleFileUpload} isExtracting={isExtracting} />

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Uploaded Files ({uploadedFiles.length})
            </CardTitle>
            <CardDescription>Files processed for company extraction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    {getFileIcon(file.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Extracted Companies Table */}
      {companies.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Extracted Companies ({companies.length})
                </CardTitle>
                <CardDescription>Review and edit the extracted company information</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {companies.filter((c) => c.status === "Applied").length} Applied
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {companies.filter((c) => c.status === "Interviewing").length} Interviewing
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {companies.filter((c) => c.status === "Offer").length} Offers
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CompanyTable
              companies={companies}
              onUpdateCompany={handleUpdateCompany}
              onDeleteCompany={handleDeleteCompany}
              getStatusColor={getStatusColor}
            />

            {/* Add Row Button */}
            <div className="flex justify-center pt-4">
              <Button variant="outline" onClick={handleAddRow} className="bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Add Row
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Save Button */}
      {companies.length > 0 && (
        <div className="flex justify-end">
          <Button onClick={handleSaveAll} disabled={isSaving} size="lg">
            {isSaving ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All
              </div>
            )}
          </Button>
        </div>
      )}

      {/* Empty State Message */}
      {companies.length === 0 && uploadedFiles.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No companies extracted yet</h3>
            <p className="text-muted-foreground mb-4">
              Upload your application files to automatically extract company information
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
