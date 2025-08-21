"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, X, CheckCircle, AlertCircle, TrendingUp, Download, RefreshCw } from "lucide-react"
import { ResumeUploadZone } from "@/components/resume-upload-zone"
import { ResumePreview } from "@/components/resume-preview"

interface UploadedFile {
  name: string
  size: number
  type: string
  content: string
}

interface MatchResult {
  score: number
  strengths: string[]
  improvements: string[]
  keywords: {
    matched: string[]
    missing: string[]
  }
}

export default function ResumeCheckerPage() {
  const [uploadedResume, setUploadedResume] = useState<UploadedFile | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null)

  const handleFileUpload = (file: File) => {
    // Simulate file processing
    const mockContent = `John Doe
Software Engineer

EXPERIENCE
Senior Software Engineer | Tech Corp | 2020-2023
• Developed scalable web applications using React, Node.js, and MongoDB
• Led a team of 5 developers in agile development processes
• Implemented CI/CD pipelines reducing deployment time by 40%
• Built RESTful APIs serving 1M+ requests daily

Software Engineer | StartupXYZ | 2018-2020
• Created responsive web interfaces using React and TypeScript
• Collaborated with UX designers to implement pixel-perfect designs
• Optimized application performance resulting in 30% faster load times

SKILLS
• Programming: JavaScript, TypeScript, Python, Java
• Frontend: React, Vue.js, HTML5, CSS3, Tailwind CSS
• Backend: Node.js, Express, Django, Spring Boot
• Databases: MongoDB, PostgreSQL, MySQL
• Cloud: AWS, Docker, Kubernetes
• Tools: Git, Jenkins, JIRA, Figma

EDUCATION
Bachelor of Science in Computer Science
University of Technology | 2014-2018`

    setUploadedResume({
      name: file.name,
      size: file.size,
      type: file.type,
      content: mockContent,
    })
  }

  const handleRemoveResume = () => {
    setUploadedResume(null)
    setMatchResult(null)
    setJobDescription("")
  }

  const handleCheckMatch = async () => {
    if (!uploadedResume || !jobDescription.trim()) return

    setIsAnalyzing(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock analysis result
    const mockResult: MatchResult = {
      score: 85,
      strengths: [
        "Strong technical skills match (React, Node.js, JavaScript)",
        "Relevant experience in web development",
        "Leadership experience mentioned",
        "Quantified achievements with metrics",
      ],
      improvements: [
        "Add more cloud platform experience (AWS, Azure)",
        "Include mobile development skills",
        "Mention experience with microservices architecture",
        "Add certifications relevant to the role",
      ],
      keywords: {
        matched: ["React", "JavaScript", "Node.js", "TypeScript", "MongoDB", "AWS", "Git"],
        missing: ["Azure", "Kubernetes", "Docker", "GraphQL", "Testing", "Agile"],
      },
    }

    setMatchResult(mockResult)
    setIsAnalyzing(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 80) return "default"
    if (score >= 60) return "secondary"
    return "destructive"
  }

  if (!uploadedResume) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Resume Checker</h1>
          <p className="text-muted-foreground">
            Upload your resume and compare it with job descriptions to get a match score and improvement suggestions.
          </p>
        </div>

        <div className="flex items-center justify-center min-h-[500px]">
          <ResumeUploadZone onFileUpload={handleFileUpload} />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Resume Checker</h1>
        <p className="text-muted-foreground">Compare your resume with job descriptions to optimize your application.</p>
      </div>

      {/* Resume Info Bar */}
      <Card>
        <CardContent className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{uploadedResume.name}</p>
              <p className="text-sm text-muted-foreground">{(uploadedResume.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleRemoveResume}>
            <X className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column - Resume Preview */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Resume Preview
            </CardTitle>
            <CardDescription>Your uploaded resume content</CardDescription>
          </CardHeader>
          <CardContent>
            <ResumePreview content={uploadedResume.content} />
          </CardContent>
        </Card>

        {/* Right Column - Job Description & Analysis */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
              <CardDescription>Paste the job description you want to compare your resume against</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="job-description">Job Description</Label>
                <Textarea
                  id="job-description"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="min-h-[200px] resize-none"
                />
              </div>
              <Button onClick={handleCheckMatch} disabled={!jobDescription.trim() || isAnalyzing} className="w-full">
                {isAnalyzing ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Analyzing Match...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Check Match
                  </div>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Match Results */}
          {matchResult && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Match Analysis
                </CardTitle>
                <CardDescription>AI-powered resume analysis results</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Score */}
                <div className="text-center space-y-2">
                  <div className={`text-4xl font-bold ${getScoreColor(matchResult.score)}`}>{matchResult.score}%</div>
                  <div className="flex items-center justify-center gap-2">
                    <Progress value={matchResult.score} className="w-32" />
                    <Badge variant={getScoreBadgeVariant(matchResult.score)}>
                      {matchResult.score >= 80 ? "Excellent" : matchResult.score >= 60 ? "Good" : "Needs Work"}
                    </Badge>
                  </div>
                </div>

                {/* Strengths */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-700 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Strengths
                  </h4>
                  <ul className="space-y-2">
                    {matchResult.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-orange-700 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Suggested Improvements
                  </h4>
                  <ul className="space-y-2">
                    {matchResult.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Keywords */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Keyword Analysis</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-green-700 mb-2">Matched Keywords</p>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.keywords.matched.map((keyword, index) => (
                          <Badge key={index} variant="secondary" className="bg-green-100 text-green-800">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-red-700 mb-2">Missing Keywords</p>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.keywords.missing.map((keyword, index) => (
                          <Badge key={index} variant="outline" className="border-red-200 text-red-700">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    New Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
