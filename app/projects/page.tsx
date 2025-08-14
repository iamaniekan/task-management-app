"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, ChevronDown, Users, Calendar, CheckCircle2, AlertTriangle, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectCreateDialog } from "@/components/projects/project-create-dialog"
import { ProjectDetailDialog } from "@/components/projects/project-detail-dialog"
import { useState } from "react"

export default function ProjectsPage() {
  const [showCreateProject, setShowCreateProject] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)

  const projects = [
    {
      id: 1,
      name: "Mobile App v2.1",
      description: "Next generation mobile application with enhanced UX",
      status: "active",
      priority: "high",
      progress: 75,
      dueDate: "Dec 20, 2024",
      team: [
        { name: "John Doe", initials: "JD" },
        { name: "Sarah Chen", initials: "SC" },
        { name: "Mike Johnson", initials: "MJ" },
      ],
      tasksCompleted: 18,
      totalTasks: 24,
      color: "emerald",
    },
    {
      id: 2,
      name: "Website Redesign",
      description: "Complete overhaul of company website and branding",
      status: "active",
      priority: "medium",
      progress: 45,
      dueDate: "Jan 15, 2025",
      team: [
        { name: "Sarah Chen", initials: "SC" },
        { name: "Alex Kim", initials: "AK" },
      ],
      tasksCompleted: 9,
      totalTasks: 20,
      color: "blue",
    },
    {
      id: 3,
      name: "API Integration",
      description: "API development and data synchronization",
      status: "paused",
      priority: "low",
      progress: 30,
      dueDate: "Feb 28, 2025",
      team: [
        { name: "Alex Kim", initials: "AK" },
        { name: "Mike Johnson", initials: "MJ" },
      ],
      tasksCompleted: 6,
      totalTasks: 20,
      color: "orange",
    },
    {
      id: 4,
      name: "Security Audit",
      description: "Comprehensive security review and vulnerability assessment",
      status: "planning",
      priority: "critical",
      progress: 10,
      dueDate: "Dec 31, 2024",
      team: [{ name: "John Doe", initials: "JD" }],
      tasksCompleted: 2,
      totalTasks: 15,
      color: "red",
    },
  ]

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

  return (
    <AppLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-medium text-white">Projects</h1>
            <p className="text-sm text-gray-400 mt-1">Manage your development projects and track progress</p>
          </div>
          <Button
            onClick={() => setShowCreateProject(true)}
            className="bg-[hsl(153,60%,53%)] hover:bg-[hsl(153,60%,48%)] text-white border-0"
          >
            New project
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search projects..."
              className="pl-10 bg-gray-900/50 border-gray-200/10 text-white placeholder:text-gray-400 focus:border-gray-200/20"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
          >
            <ChevronDown className="h-4 w-4 mr-2" />
            All projects
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-gray-900/50 border-gray-200/10 hover:bg-gray-900/70 transition-colors cursor-pointer group"
            >
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-medium text-white">{project.name}</h3>
                      <Badge className={`${getStatusColor(project.status)} text-white text-xs border-0`}>
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400 line-clamp-2">{project.description}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-300 transition-colors flex-shrink-0 ml-2" />
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Progress</span>
                    <span className="text-sm text-white">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-300">
                      {project.tasksCompleted}/{project.totalTasks} tasks
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{project.dueDate}</span>
                  </div>
                </div>

                {/* Team and Priority */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-400" />
                    <div className="flex -space-x-2">
                      {project.team.slice(0, 3).map((member, index) => (
                        <Avatar key={index} className="w-6 h-6 border-2 border-gray-900">
                          <AvatarFallback className="text-xs bg-gray-700 text-gray-300">
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {project.team.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-gray-900 flex items-center justify-center">
                          <span className="text-xs text-gray-300">+{project.team.length - 3}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <AlertTriangle className={`h-4 w-4 ${getPriorityColor(project.priority)}`} />
                    <span className={`text-sm capitalize ${getPriorityColor(project.priority)}`}>
                      {project.priority}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <ProjectCreateDialog open={showCreateProject} onOpenChange={setShowCreateProject} />
      <ProjectDetailDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </AppLayout>
  )
}
