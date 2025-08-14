"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, CheckCircle2, AlertTriangle, Edit, MoreHorizontal, Target, Activity } from "lucide-react"
import { useState } from "react"

interface ProjectDetailDialogProps {
  project: any
  onClose: () => void
}

export function ProjectDetailDialog({ project, onClose }: ProjectDetailDialogProps) {
  const [isEditing, setIsEditing] = useState(false)

  if (!project) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-[hsl(153,60%,53%)]"
      case "paused":
        return "bg-yellow-500"
      case "planning":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-400"
      case "high":
        return "text-orange-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-gray-400"
    }
  }

  const recentTasks = [
    { id: 1, title: "Implement user authentication", status: "completed", assignee: "JD" },
    { id: 2, title: "Design dashboard mockups", status: "in-progress", assignee: "SC" },
    { id: 3, title: "Set up CI/CD pipeline", status: "todo", assignee: "MJ" },
  ]

  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-950 border-gray-200/10">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <DialogTitle className="text-xl font-medium text-white">{project.name}</DialogTitle>
            <Badge className={`${getStatusColor(project.status)} text-white text-xs border-0`}>{project.status}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Project Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-900/50 border-gray-200/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-400">Progress</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-semibold text-white">{project.progress}%</span>
                    <span className="text-sm text-gray-400">
                      {project.tasksCompleted}/{project.totalTasks} tasks
                    </span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-200/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-400">Due Date</span>
                </div>
                <div className="text-2xl font-semibold text-white">{project.dueDate}</div>
                <div className="text-sm text-gray-400 mt-1">12 days remaining</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-200/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className={`h-4 w-4 ${getPriorityColor(project.priority)}`} />
                  <span className="text-sm text-gray-400">Priority</span>
                </div>
                <div className={`text-2xl font-semibold capitalize ${getPriorityColor(project.priority)}`}>
                  {project.priority}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-900/50 border-gray-200/10">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="tasks"
                className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
              >
                Tasks
              </TabsTrigger>
              <TabsTrigger
                value="team"
                className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
              >
                Team
              </TabsTrigger>
              <TabsTrigger
                value="activity"
                className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
              >
                Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <Card className="bg-gray-900/50 border-gray-200/10">
                <CardHeader>
                  <CardTitle className="text-white">Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{project.description}</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-200/10">
                <CardHeader>
                  <CardTitle className="text-white">Recent Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              task.status === "completed"
                                ? "text-green-400"
                                : task.status === "in-progress"
                                  ? "text-yellow-400"
                                  : "text-gray-400"
                            }`}
                          />
                          <span className="text-gray-300">{task.title}</span>
                        </div>
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs bg-gray-700 text-gray-300">{task.assignee}</AvatarFallback>
                        </Avatar>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Task management integration coming soon</p>
              </div>
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <Card className="bg-gray-900/50 border-gray-200/10">
                <CardHeader>
                  <CardTitle className="text-white">Team Members</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {project.team.map((member: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gray-700 text-gray-300">{member.initials}</AvatarFallback>
                          </Avatar>
                          <span className="text-gray-300">{member.name}</span>
                        </div>
                        <Badge variant="outline" className="border-gray-200/10 text-gray-400">
                          Developer
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Activity feed coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
