"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  CheckSquare,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChartIcon,
  LineChartIcon,
  Activity,
} from "lucide-react"

const taskCompletionData = [
  { month: "Jan", completed: 45, assigned: 52, efficiency: 87 },
  { month: "Feb", completed: 52, assigned: 58, efficiency: 90 },
  { month: "Mar", completed: 48, assigned: 55, efficiency: 87 },
  { month: "Apr", completed: 61, assigned: 68, efficiency: 90 },
  { month: "May", completed: 55, assigned: 62, efficiency: 89 },
  { month: "Jun", completed: 67, assigned: 72, efficiency: 93 },
  { month: "Jul", completed: 58, assigned: 65, efficiency: 89 },
  { month: "Aug", completed: 72, assigned: 78, efficiency: 92 },
  { month: "Sep", completed: 69, assigned: 75, efficiency: 92 },
  { month: "Oct", completed: 76, assigned: 82, efficiency: 93 },
  { month: "Nov", completed: 71, assigned: 78, efficiency: 91 },
  { month: "Dec", completed: 84, assigned: 89, efficiency: 94 },
]

const projectStatusData = [
  { name: "Completed", value: 12, color: "#22c55e" },
  { name: "In Progress", value: 8, color: "#3b82f6" },
  { name: "On Hold", value: 3, color: "#f59e0b" },
  { name: "Cancelled", value: 2, color: "#ef4444" },
]

const teamProductivityData = [
  { name: "John Doe", tasks: 24, completed: 22, efficiency: 92 },
  { name: "Sarah Chen", tasks: 18, completed: 16, efficiency: 89 },
  { name: "Mike Johnson", tasks: 21, completed: 19, efficiency: 90 },
  { name: "Alex Kim", tasks: 15, completed: 14, efficiency: 93 },
  { name: "Emma Wilson", tasks: 12, completed: 11, efficiency: 92 },
]

const burndownData = [
  { day: "Day 1", planned: 100, actual: 100 },
  { day: "Day 2", planned: 95, actual: 98 },
  { day: "Day 3", planned: 90, actual: 94 },
  { day: "Day 4", planned: 85, actual: 89 },
  { day: "Day 5", planned: 80, actual: 83 },
  { day: "Day 6", planned: 75, actual: 76 },
  { day: "Day 7", planned: 70, actual: 68 },
  { day: "Day 8", planned: 65, actual: 59 },
  { day: "Day 9", planned: 60, actual: 52 },
  { day: "Day 10", planned: 55, actual: 45 },
  { day: "Day 11", planned: 50, actual: 38 },
  { day: "Day 12", planned: 45, actual: 32 },
  { day: "Day 13", planned: 40, actual: 25 },
  { day: "Day 14", planned: 35, actual: 18 },
]



export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("last-30-days")
  const [selectedProject, setSelectedProject] = useState("all")

  const totalTasks = taskCompletionData.reduce((acc, curr) => acc + curr.assigned, 0)
  const completedTasks = taskCompletionData.reduce((acc, curr) => acc + curr.completed, 0)
  const avgEfficiency = Math.round(
    taskCompletionData.reduce((acc, curr) => acc + curr.efficiency, 0) / taskCompletionData.length,
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Reports</h1>
          <p className="text-muted-foreground">Track performance, productivity, and project insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="last-year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </span>
              from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round((completedTasks / totalTasks) * 100)}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +3%
              </span>
              from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Efficiency</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgEfficiency}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +2%
              </span>
              from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <PieChartIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStatusData.find((p) => p.name === "In Progress")?.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-500 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                -1
              </span>
              from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Task Completion Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Task Completion Trend</CardTitle>
                <CardDescription>Monthly task completion and assignment trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    completed: { label: "Completed", color: "#22c55e" },
                    assigned: { label: "Assigned", color: "#3b82f6" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={taskCompletionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="assigned"
                        stackId="1"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.3}
                      />
                      <Area
                        type="monotone"
                        dataKey="completed"
                        stackId="2"
                        stroke="#22c55e"
                        fill="#22c55e"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Project Status Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Project Status Distribution</CardTitle>
                <CardDescription>Current status of all projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    completed: { label: "Completed", color: "#22c55e" },
                    inProgress: { label: "In Progress", color: "#3b82f6" },
                    onHold: { label: "On Hold", color: "#f59e0b" },
                    cancelled: { label: "Cancelled", color: "#ef4444" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={projectStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {projectStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="flex flex-wrap gap-2 mt-4">
                  {projectStatusData.map((item) => (
                    <div key={item.name} className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm">
                        {item.name}: {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Team Productivity */}
          <Card>
            <CardHeader>
              <CardTitle>Team Productivity Overview</CardTitle>
              <CardDescription>Individual team member performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamProductivityData.map((member) => (
                  <div key={member.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{member.name}</span>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>
                          {member.completed}/{member.tasks} tasks
                        </span>
                        <Badge variant={member.efficiency >= 90 ? "default" : "secondary"}>
                          {member.efficiency}% efficiency
                        </Badge>
                      </div>
                    </div>
                    <Progress value={member.efficiency} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sprint Burndown */}
            <Card>
              <CardHeader>
                <CardTitle>Sprint Burndown Chart</CardTitle>
                <CardDescription>Current sprint progress vs planned timeline</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    planned: { label: "Planned", color: "#94a3b8" },
                    actual: { label: "Actual", color: "#3b82f6" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={burndownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="planned" stroke="#94a3b8" strokeDasharray="5 5" />
                      <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Project Health */}
            <Card>
              <CardHeader>
                <CardTitle>Project Health Metrics</CardTitle>
                <CardDescription>Key performance indicators for active projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { name: "Mobile App v2.1", progress: 75, health: "good", tasks: "18/24", budget: "75%" },
                    { name: "Website Redesign", progress: 45, health: "warning", tasks: "7/16", budget: "45%" },
                    { name: "API Integration", progress: 90, health: "excellent", tasks: "7/8", budget: "90%" },
                  ].map((project) => (
                    <div key={project.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{project.name}</span>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={
                              project.health === "excellent"
                                ? "default"
                                : project.health === "good"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {project.health}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Tasks: {project.tasks}</span>
                        <span>Budget: {project.budget}</span>
                        <span>{project.progress}% complete</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Performance Analysis</CardTitle>
              <CardDescription>Detailed breakdown of team member contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  completed: { label: "Completed Tasks", color: "#22c55e" },
                  efficiency: { label: "Efficiency %", color: "#3b82f6" },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={teamProductivityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="completed" fill="#22c55e" />
                    <Bar dataKey="efficiency" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>



        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Project Summary Report",
                description: "Comprehensive overview of all projects",
                icon: BarChart3,
                type: "PDF",
                lastGenerated: "2 hours ago",
              },
              {
                title: "Team Performance Report",
                description: "Individual and team productivity metrics",
                icon: Users,
                type: "Excel",
                lastGenerated: "1 day ago",
              },
              {
                title: "Sprint Report",
                description: "Sprint completion and burndown analysis",
                icon: LineChartIcon,
                type: "PDF",
                lastGenerated: "5 hours ago",
              },
              {
                title: "Budget Analysis",
                description: "Project costs and budget utilization",
                icon: PieChartIcon,
                type: "Excel",
                lastGenerated: "1 day ago",
              },
              {
                title: "Custom Report",
                description: "Build your own custom analytics report",
                icon: Filter,
                type: "Various",
                lastGenerated: "Never",
              },
            ].map((report) => (
              <Card key={report.title} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <report.icon className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                  </div>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Format:</span>
                      <Badge variant="outline">{report.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last generated:</span>
                      <span>{report.lastGenerated}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Generate
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
