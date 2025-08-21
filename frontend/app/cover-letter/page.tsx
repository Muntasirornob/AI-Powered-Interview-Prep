"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  FileText,
  Copy,
  Edit,
  RefreshCw,
  Save,
  Building2,
  Target,
  MessageSquare,
  CheckCircle,
  Download,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface Company {
  id: string
  name: string
  role?: string
  source?: string
}

interface GeneratedContent {
  type: "cover-letter" | "cold-email"
  content: string
  company: string
  role: string
  tone: string
  goal: string
  timestamp: Date
}

// Mock companies from Company Extractor
const mockCompanies: Company[] = [
  { id: "1", name: "Google", role: "Software Engineer", source: "LinkedIn" },
  { id: "2", name: "Meta", role: "Frontend Developer", source: "Company Website" },
  { id: "3", name: "Microsoft", role: "Full Stack Developer", source: "Indeed" },
  { id: "4", name: "Amazon", role: "Software Development Engineer", source: "LinkedIn" },
  { id: "5", name: "Apple", role: "iOS Developer", source: "AngelList" },
  { id: "6", name: "Netflix", role: "Senior Software Engineer", source: "LinkedIn" },
  { id: "7", name: "Spotify", role: "Backend Developer", source: "Company Website" },
]

const toneOptions = [
  { value: "formal", label: "Formal" },
  { value: "friendly", label: "Friendly" },
  { value: "passionate", label: "Passionate" },
  { value: "concise", label: "Concise" },
]

const mockCoverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the {role} position at {company}. With my background in software development and passion for creating innovative solutions, I am excited about the opportunity to contribute to your team's success.

In my previous role as a Senior Software Engineer, I have developed scalable web applications using modern technologies including React, Node.js, and cloud platforms. My experience includes:

• Leading cross-functional teams to deliver high-quality software products
• Implementing CI/CD pipelines that reduced deployment time by 40%
• Building RESTful APIs that serve over 1 million requests daily
• Collaborating with product managers and designers to create user-centric solutions

What particularly attracts me to {company} is your commitment to innovation and your impact on millions of users worldwide. I am eager to bring my technical expertise and collaborative approach to help drive your mission forward.

I would welcome the opportunity to discuss how my skills and enthusiasm can contribute to your team. Thank you for considering my application.

Best regards,
John Doe`

const mockColdEmail = `Subject: Exploring {role} Opportunities at {company}

Hi there,

I hope this email finds you well. My name is John Doe, and I'm a passionate software engineer with {experience} years of experience in full-stack development.

I've been following {company}'s work and am genuinely impressed by your innovative approach to {industry}. Your recent {project/achievement} particularly caught my attention and aligns perfectly with my interests in {relevant_area}.

A bit about my background:
• {experience} years of experience in software development
• Expertise in React, Node.js, Python, and cloud technologies
• Track record of building scalable applications serving millions of users
• Strong collaboration skills with cross-functional teams

I'm currently {goal} and would love to explore potential opportunities to contribute to {company}'s mission. I'd be thrilled to have a brief conversation about how my skills might align with your team's needs.

Would you be open to a quick 15-minute chat in the coming weeks? I'm happy to work around your schedule.

Thank you for your time, and I look forward to hearing from you.

Best regards,
John Doe
john.doe@email.com
LinkedIn: linkedin.com/in/johndoe`

export default function CoverLetterGeneratorPage() {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)
  const [role, setRole] = useState("")
  const [tone, setTone] = useState("")
  const [goal, setGoal] = useState("")
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState("")
  const [isCopied, setIsCopied] = useState(false)

  const handleCompanySelect = (companyId: string) => {
    const company = mockCompanies.find((c) => c.id === companyId)
    if (company) {
      setSelectedCompany(company)
      setRole(company.role || "")
    }
  }

  const generateContent = async (type: "cover-letter" | "cold-email") => {
    if (!selectedCompany || !role || !tone || !goal) return

    setIsGenerating(true)

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const template = type === "cover-letter" ? mockCoverLetter : mockColdEmail
    const content = template
      .replace(/{company}/g, selectedCompany.name)
      .replace(/{role}/g, role)
      .replace(/{goal}/g, goal.toLowerCase())
      .replace(/{experience}/g, "3")
      .replace(/{industry}/g, "technology")
      .replace(/{project\/achievement}/g, "product launch")
      .replace(/{relevant_area}/g, "software engineering")

    const generated: GeneratedContent = {
      type,
      content,
      company: selectedCompany.name,
      role,
      tone,
      goal,
      timestamp: new Date(),
    }

    setGeneratedContent(generated)
    setEditedContent(content)
    setIsGenerating(false)
    setIsEditing(false)
  }

  const handleCopy = async () => {
    if (!generatedContent) return

    await navigator.clipboard.writeText(isEditing ? editedContent : generatedContent.content)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleSave = () => {
    if (generatedContent && isEditing) {
      setGeneratedContent({
        ...generatedContent,
        content: editedContent,
      })
      setIsEditing(false)
    }
  }

  const handleRegenerate = () => {
    if (generatedContent) {
      generateContent(generatedContent.type)
    }
  }

  const getToneDescription = (toneValue: string) => {
    switch (toneValue) {
      case "formal":
        return "Professional and traditional business tone"
      case "friendly":
        return "Warm and approachable while maintaining professionalism"
      case "passionate":
        return "Enthusiastic and energetic about the opportunity"
      case "concise":
        return "Brief and to-the-point communication"
      default:
        return ""
    }
  }

  const canGenerate = selectedCompany && role && tone && goal && !isGenerating

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Cover Letter Generator</h1>
        <p className="text-muted-foreground">
          Generate personalized cover letters and cold emails for companies you've applied to or want to reach out to.
        </p>
      </div>

      {/* Company Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Select Company
          </CardTitle>
          <CardDescription>Choose from companies you've previously extracted or applied to</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="company-select">Select a company to generate a tailored cover letter or cold email</Label>
            <Select onValueChange={handleCompanySelect}>
              <SelectTrigger id="company-select">
                <SelectValue placeholder="Choose company..." />
              </SelectTrigger>
              <SelectContent>
                {mockCompanies.map((company) => (
                  <SelectItem key={company.id} value={company.id}>
                    <div className="flex items-center justify-between w-full">
                      <span className="font-medium">{company.name}</span>
                      {company.role && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {company.role}
                        </Badge>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Form */}
      {selectedCompany && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Customize Your Message
            </CardTitle>
            <CardDescription>
              Provide details to generate a personalized message for {selectedCompany.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Role/Position */}
            <div className="space-y-2">
              <Label htmlFor="role">Role / Position</Label>
              <Input
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Software Engineer, Product Manager"
              />
            </div>

            {/* Tone */}
            <div className="space-y-2">
              <Label htmlFor="tone">Tone of the message</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger id="tone">
                  <SelectValue placeholder="Select tone..." />
                </SelectTrigger>
                <SelectContent>
                  {toneOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="space-y-1">
                        <div className="font-medium">{option.label}</div>
                        <div className="text-xs text-muted-foreground">{getToneDescription(option.value)}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Goal */}
            <div className="space-y-2">
              <Label htmlFor="goal">Your Goal</Label>
              <Input
                id="goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Looking for internship, Open to full-time, Seeking remote opportunities"
              />
            </div>

            {/* Generate Buttons */}
            <div className="flex gap-3 pt-4">
              <Button onClick={() => generateContent("cover-letter")} disabled={!canGenerate} className="flex-1">
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Generating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Generate Cover Letter
                  </div>
                )}
              </Button>
              <Button
                onClick={() => generateContent("cold-email")}
                disabled={!canGenerate}
                variant="outline"
                className="flex-1 bg-transparent"
              >
                {isGenerating ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Generating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Generate Cold Email
                  </div>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Generated Content */}
      {generatedContent && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  {generatedContent.type === "cover-letter" ? (
                    <FileText className="h-5 w-5" />
                  ) : (
                    <Mail className="h-5 w-5" />
                  )}
                  Generated {generatedContent.type === "cover-letter" ? "Cover Letter" : "Cold Email"}
                </CardTitle>
                <CardDescription>
                  For {generatedContent.company} • {generatedContent.role} • {generatedContent.tone} tone
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{generatedContent.timestamp.toLocaleDateString()}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Content Preview */}
            <div className="border rounded-lg bg-muted/20">
              {isEditing ? (
                <Textarea
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  className="min-h-[400px] border-0 bg-transparent resize-none focus-visible:ring-0"
                />
              ) : (
                <ScrollArea className="h-[400px] w-full">
                  <div className="p-4">
                    <pre className="whitespace-pre-wrap text-sm font-mono leading-relaxed">
                      {generatedContent.content}
                    </pre>
                  </div>
                </ScrollArea>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleCopy} size="sm" className="bg-transparent">
                  {isCopied ? (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Copied!
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Copy className="h-4 w-4" />
                      Copy
                    </div>
                  )}
                </Button>

                {isEditing ? (
                  <Button onClick={handleSave} size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                ) : (
                  <Button variant="outline" onClick={() => setIsEditing(true)} size="sm" className="bg-transparent">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleRegenerate} size="sm" className="bg-transparent">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>

            {/* Generation Details */}
            <Separator />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="font-medium text-muted-foreground">Company</p>
                <p>{generatedContent.company}</p>
              </div>
              <div>
                <p className="font-medium text-muted-foreground">Role</p>
                <p>{generatedContent.role}</p>
              </div>
              <div>
                <p className="font-medium text-muted-foreground">Tone</p>
                <p className="capitalize">{generatedContent.tone}</p>
              </div>
              <div>
                <p className="font-medium text-muted-foreground">Goal</p>
                <p>{generatedContent.goal}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!selectedCompany && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ready to create your message?</h3>
            <p className="text-muted-foreground mb-4">
              Select a company from your extracted list to generate a personalized cover letter or cold email
            </p>
            <Badge variant="secondary" className="text-xs">
              {mockCompanies.length} companies available
            </Badge>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
