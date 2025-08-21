import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  Building2,
  MessageSquare,
  Mail,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Target,
  Calendar,
  ArrowRight,
} from "lucide-react"

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Track your interview preparation progress and get AI-powered insights.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resume Match Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={85} className="flex-1" />
              <Badge variant="secondary" className="text-xs">
                Good
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">+12% from last check</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Companies Applied</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+3 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Interview Sessions</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">8 hours total practice</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cover Letters</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">Generated this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Your latest interview preparation activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Resume analyzed for Google SWE role</p>
                <p className="text-xs text-muted-foreground">2 hours ago • 92% match</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                <MessageSquare className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">AI interview session completed</p>
                <p className="text-xs text-muted-foreground">5 hours ago • Behavioral questions</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                <Mail className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Cover letter generated for Meta</p>
                <p className="text-xs text-muted-foreground">1 day ago • Product Manager role</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                <Building2 className="h-4 w-4 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">5 companies extracted from screenshots</p>
                <p className="text-xs text-muted-foreground">2 days ago • LinkedIn applications</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>Jump into your most used features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-between bg-transparent" variant="outline">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Check Resume Match
              </div>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button className="w-full justify-between bg-transparent" variant="outline">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Start Interview Practice
              </div>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button className="w-full justify-between bg-transparent" variant="outline">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Generate Cover Letter
              </div>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button className="w-full justify-between bg-transparent" variant="outline">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Extract Companies
              </div>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Interview Readiness</CardTitle>
            <CardDescription>Based on your recent practice sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Technical Questions</span>
                <Badge variant="secondary">78%</Badge>
              </div>
              <Progress value={78} />

              <div className="flex justify-between items-center">
                <span className="text-sm">Behavioral Questions</span>
                <Badge variant="secondary">92%</Badge>
              </div>
              <Progress value={92} />

              <div className="flex justify-between items-center">
                <span className="text-sm">System Design</span>
                <Badge variant="secondary">65%</Badge>
              </div>
              <Progress value={65} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Application Tracker</CardTitle>
            <CardDescription>Your job application pipeline</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm">Applied</span>
                </div>
                <span className="font-semibold">24</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-sm">In Review</span>
                </div>
                <span className="font-semibold">8</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm">Interviews</span>
                </div>
                <span className="font-semibold">3</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm">Rejected</span>
                </div>
                <span className="font-semibold">5</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
            <CardDescription>Stay on top of your preparation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                <Calendar className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Google interview</p>
                  <p className="text-xs text-muted-foreground">Tomorrow, 2:00 PM</p>
                </div>
                <Badge variant="destructive" className="text-xs">
                  High
                </Badge>
              </div>

              <div className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                <AlertCircle className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Update resume for Meta role</p>
                  <p className="text-xs text-muted-foreground">Due in 2 days</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  Medium
                </Badge>
              </div>

              <div className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                <Users className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Practice system design</p>
                  <p className="text-xs text-muted-foreground">This week</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  Low
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
