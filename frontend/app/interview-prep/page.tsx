"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MessageSquare, FileText, Send, ArrowRight, Bot, User, Star, TrendingUp } from "lucide-react"
import { PDFUploadZone } from "@/components/pdf-upload-zone"
import { ScrollArea } from "@/components/ui/scroll-area"

interface UploadedPDF {
  id: string
  name: string
  size: number
}

interface ChatMessage {
  id: string
  type: "question" | "answer" | "feedback"
  content: string
  timestamp: Date
  score?: number
  evaluation?: string
  tips?: string[]
}

const mockQuestions = [
  "Tell me about a time when you had to handle a difficult situation with a team member or colleague.",
  "Describe a project where you had to learn a new technology or skill quickly. How did you approach it?",
  "Can you walk me through a time when you had to make a decision with incomplete information?",
  "Tell me about a time when you received constructive criticism. How did you handle it?",
  "Describe a situation where you had to prioritize multiple competing deadlines.",
  "Can you give me an example of when you had to persuade someone to see your point of view?",
  "Tell me about a time when you failed at something. What did you learn from it?",
  "Describe a situation where you had to work with someone whose communication style was very different from yours.",
]

const mockFeedback = [
  {
    evaluation:
      "Good structure with clear situation setup, but could benefit from more specific metrics and quantifiable results.",
    score: 7,
    tips: [
      "Use the STAR method more explicitly (Situation, Task, Action, Result)",
      "Include specific numbers or metrics to demonstrate impact",
      "Elaborate more on the lessons learned and how you applied them later",
    ],
  },
  {
    evaluation: "Excellent use of specific examples and clear problem-solving approach. Well-structured response.",
    score: 9,
    tips: [
      "Consider mentioning how this experience prepared you for future challenges",
      "Could add more detail about stakeholder communication",
    ],
  },
  {
    evaluation: "Decent answer but lacks depth in explaining the decision-making process and outcomes.",
    score: 6,
    tips: [
      "Explain your thought process more clearly",
      "Describe the criteria you used to make the decision",
      "Include more details about the final outcome and its impact",
      "Show how you validated your decision afterward",
    ],
  },
]

export default function AIInterviewPrepPage() {
  const [uploadedPDFs, setUploadedPDFs] = useState<UploadedPDF[]>([])
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)

  const handlePDFUpload = (files: File[]) => {
    const newPDFs = files.map((file) => ({
      id: Date.now().toString() + Math.random().toString(),
      name: file.name,
      size: file.size,
    }))
    setUploadedPDFs((prev) => [...prev, ...newPDFs])
  }

  const handleRemovePDF = (id: string) => {
    setUploadedPDFs((prev) => prev.filter((pdf) => pdf.id !== id))
  }

  const startInterview = () => {
    const firstQuestion: ChatMessage = {
      id: Date.now().toString(),
      type: "question",
      content: mockQuestions[0],
      timestamp: new Date(),
    }
    setChatMessages([firstQuestion])
    setQuestionIndex(0)
  }

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) return

    setIsSubmitting(true)

    // Add user answer to chat
    const answerMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "answer",
      content: currentAnswer,
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, answerMessage])

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Add AI feedback
    const randomFeedback = mockFeedback[Math.floor(Math.random() * mockFeedback.length)]
    const feedbackMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: "feedback",
      content: "Here's my analysis of your response:",
      timestamp: new Date(),
      score: randomFeedback.score,
      evaluation: randomFeedback.evaluation,
      tips: randomFeedback.tips,
    }

    setChatMessages((prev) => [...prev, feedbackMessage])
    setCurrentAnswer("")
    setIsSubmitting(false)
  }

  const handleNextQuestion = async () => {
    setIsGeneratingQuestion(true)

    // Simulate AI generating next question
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const nextIndex = (questionIndex + 1) % mockQuestions.length
    const nextQuestion: ChatMessage = {
      id: Date.now().toString(),
      type: "question",
      content: mockQuestions[nextIndex],
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, nextQuestion])
    setQuestionIndex(nextIndex)
    setIsGeneratingQuestion(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600"
    if (score >= 6) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 8) return "default"
    if (score >= 6) return "secondary"
    return "destructive"
  }

  const averageScore = chatMessages
    .filter((msg) => msg.type === "feedback" && msg.score)
    .reduce((acc, msg, _, arr) => acc + (msg.score || 0) / arr.length, 0)

  const canSubmitAnswer = currentAnswer.trim().length > 0 && !isSubmitting
  const lastMessage = chatMessages[chatMessages.length - 1]
  const canAskNextQuestion = lastMessage?.type === "feedback" && !isGeneratingQuestion

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Interview Prep</h1>
        <p className="text-muted-foreground">
          Upload your interview preparation materials and practice with AI-powered behavioral and technical questions.
        </p>
      </div>

      {/* PDF Upload Zone */}
      <PDFUploadZone onFileUpload={handlePDFUpload} />

      {/* Uploaded PDFs */}
      {uploadedPDFs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Uploaded Materials ({uploadedPDFs.length})
            </CardTitle>
            <CardDescription>AI will use these materials to generate relevant interview questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {uploadedPDFs.map((pdf) => (
                <div key={pdf.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100">
                      <FileText className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{pdf.name}</p>
                      <p className="text-xs text-muted-foreground">{(pdf.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleRemovePDF(pdf.id)}>
                    Remove
                  </Button>
                </div>
              ))}
            </div>

            {chatMessages.length === 0 && (
              <div className="flex justify-center pt-4">
                <Button onClick={startInterview} className="gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Start Interview Practice
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Interview Statistics */}
      {chatMessages.some((msg) => msg.type === "feedback") && (
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium">Average Score</span>
              </div>
              <div className={`text-2xl font-bold ${getScoreColor(averageScore)}`}>{averageScore.toFixed(1)}/10</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">Questions Answered</span>
              </div>
              <div className="text-2xl font-bold">{chatMessages.filter((msg) => msg.type === "answer").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">Improvement Areas</span>
              </div>
              <div className="text-2xl font-bold">
                {chatMessages.filter((msg) => msg.type === "feedback" && (msg.score || 0) < 8).length}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Chat Interface */}
      {chatMessages.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Interview Session
            </CardTitle>
            <CardDescription>Practice your responses and get AI-powered feedback</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-6">
                {chatMessages.map((message) => (
                  <div key={message.id} className="space-y-3">
                    {message.type === "question" && (
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="bg-primary/10 rounded-lg p-4">
                            <p className="font-medium text-primary">AI Interviewer</p>
                            <p className="mt-1">{message.content}</p>
                          </div>
                          <p className="text-xs text-muted-foreground">{message.timestamp.toLocaleTimeString()}</p>
                        </div>
                      </div>
                    )}

                    {message.type === "answer" && (
                      <div className="flex gap-3 justify-end">
                        <div className="flex-1 space-y-2 max-w-[80%]">
                          <div className="bg-muted rounded-lg p-4">
                            <p className="font-medium">Your Answer</p>
                            <p className="mt-1 whitespace-pre-wrap">{message.content}</p>
                          </div>
                          <p className="text-xs text-muted-foreground text-right">
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted flex-shrink-0">
                          <User className="h-4 w-4" />
                        </div>
                      </div>
                    )}

                    {message.type === "feedback" && (
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600 flex-shrink-0">
                          <Star className="h-4 w-4" />
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="font-medium text-green-800">AI Feedback</p>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-green-700">Score:</span>
                                <Badge variant={getScoreBadgeVariant(message.score || 0)}>{message.score}/10</Badge>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <p className="text-sm font-medium text-green-800 mb-1">Evaluation:</p>
                                <p className="text-sm text-green-700">{message.evaluation}</p>
                              </div>

                              {message.score && (
                                <div>
                                  <p className="text-sm font-medium text-green-800 mb-2">Score Breakdown:</p>
                                  <Progress value={message.score * 10} className="h-2" />
                                </div>
                              )}

                              {message.tips && message.tips.length > 0 && (
                                <div>
                                  <p className="text-sm font-medium text-green-800 mb-2">Tips for Improvement:</p>
                                  <ul className="space-y-1">
                                    {message.tips.map((tip, index) => (
                                      <li key={index} className="flex items-start gap-2 text-sm text-green-700">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                        {tip}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{message.timestamp.toLocaleTimeString()}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Answer Input */}
            {lastMessage?.type === "question" && (
              <div className="mt-6 space-y-4">
                <Textarea
                  placeholder="Type your answer here... Be specific and use examples from your experience."
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
                <div className="flex justify-between items-center">
                  <p className="text-sm text-muted-foreground">
                    {currentAnswer.length} characters • Aim for 200-400 words
                  </p>
                  <Button onClick={handleSubmitAnswer} disabled={!canSubmitAnswer}>
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Analyzing...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Submit Answer
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Next Question Button */}
            {canAskNextQuestion && (
              <div className="mt-6 flex justify-center">
                <Button onClick={handleNextQuestion} disabled={isGeneratingQuestion} size="lg">
                  {isGeneratingQuestion ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Generating Question...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4" />
                      Next Question
                    </div>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {uploadedPDFs.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ready to practice?</h3>
            <p className="text-muted-foreground mb-4">
              Upload your interview preparation materials to get started with AI-powered practice sessions
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
