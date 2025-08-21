"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, Calendar } from "lucide-react"
import type { CompanyData } from "@/app/company-extractor/page"

interface CompanyTableProps {
  companies: CompanyData[]
  onUpdateCompany: (id: string, field: keyof CompanyData, value: string) => void
  onDeleteCompany: (id: string) => void
  getStatusColor: (status: string) => string
}

const statusOptions = ["Applied", "Interviewing", "Rejected", "Offer", "Ghosted"] as const

export function CompanyTable({ companies, onUpdateCompany, onDeleteCompany, getStatusColor }: CompanyTableProps) {
  const [editingCell, setEditingCell] = useState<string | null>(null)

  const handleCellClick = (cellId: string) => {
    setEditingCell(cellId)
  }

  const handleCellBlur = () => {
    setEditingCell(null)
  }

  const handleInputChange = (id: string, field: keyof CompanyData, value: string) => {
    onUpdateCompany(id, field, value)
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Company Name</TableHead>
            <TableHead className="font-semibold">Role / Position</TableHead>
            <TableHead className="font-semibold">Source</TableHead>
            <TableHead className="font-semibold">Application Date</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company) => (
            <TableRow key={company.id} className="hover:bg-muted/25">
              {/* Company Name */}
              <TableCell className="font-medium">
                {editingCell === `${company.id}-companyName` ? (
                  <Input
                    value={company.companyName}
                    onChange={(e) => handleInputChange(company.id, "companyName", e.target.value)}
                    onBlur={handleCellBlur}
                    onKeyDown={(e) => e.key === "Enter" && handleCellBlur()}
                    className="h-8 border-0 bg-transparent p-0 focus-visible:ring-1"
                    autoFocus
                  />
                ) : (
                  <div
                    className="cursor-pointer hover:bg-muted/50 p-2 rounded min-h-[32px] flex items-center"
                    onClick={() => handleCellClick(`${company.id}-companyName`)}
                  >
                    {company.companyName || "Click to edit"}
                  </div>
                )}
              </TableCell>

              {/* Role */}
              <TableCell>
                {editingCell === `${company.id}-role` ? (
                  <Input
                    value={company.role}
                    onChange={(e) => handleInputChange(company.id, "role", e.target.value)}
                    onBlur={handleCellBlur}
                    onKeyDown={(e) => e.key === "Enter" && handleCellBlur()}
                    className="h-8 border-0 bg-transparent p-0 focus-visible:ring-1"
                    autoFocus
                  />
                ) : (
                  <div
                    className="cursor-pointer hover:bg-muted/50 p-2 rounded min-h-[32px] flex items-center"
                    onClick={() => handleCellClick(`${company.id}-role`)}
                  >
                    {company.role || "Click to edit"}
                  </div>
                )}
              </TableCell>

              {/* Source */}
              <TableCell>
                {editingCell === `${company.id}-source` ? (
                  <Input
                    value={company.source}
                    onChange={(e) => handleInputChange(company.id, "source", e.target.value)}
                    onBlur={handleCellBlur}
                    onKeyDown={(e) => e.key === "Enter" && handleCellBlur()}
                    className="h-8 border-0 bg-transparent p-0 focus-visible:ring-1"
                    autoFocus
                  />
                ) : (
                  <div
                    className="cursor-pointer hover:bg-muted/50 p-2 rounded min-h-[32px] flex items-center"
                    onClick={() => handleCellClick(`${company.id}-source`)}
                  >
                    {company.source || "Click to edit"}
                  </div>
                )}
              </TableCell>

              {/* Application Date */}
              <TableCell>
                {editingCell === `${company.id}-applicationDate` ? (
                  <Input
                    type="date"
                    value={company.applicationDate}
                    onChange={(e) => handleInputChange(company.id, "applicationDate", e.target.value)}
                    onBlur={handleCellBlur}
                    className="h-8 border-0 bg-transparent p-0 focus-visible:ring-1"
                    autoFocus
                  />
                ) : (
                  <div
                    className="cursor-pointer hover:bg-muted/50 p-2 rounded min-h-[32px] flex items-center gap-2"
                    onClick={() => handleCellClick(`${company.id}-applicationDate`)}
                  >
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    {company.applicationDate ? formatDate(company.applicationDate) : "Click to edit"}
                  </div>
                )}
              </TableCell>

              {/* Status */}
              <TableCell>
                <Select
                  value={company.status}
                  onValueChange={(value) => handleInputChange(company.id, "status", value)}
                >
                  <SelectTrigger className="h-8 border-0 bg-transparent p-0 focus:ring-1">
                    <SelectValue asChild>
                      <Badge className={getStatusColor(company.status)}>{company.status}</Badge>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        <Badge className={getStatusColor(status)}>{status}</Badge>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>

              {/* Delete Button */}
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteCompany(company.id)}
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
