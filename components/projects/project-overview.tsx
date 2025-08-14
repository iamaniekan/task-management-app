"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectCreateDialog } from "./project-create-dialog"
import {
  Plus,
  MoreHorizontal,
  Users,
  CheckSquare,
  Calendar,
  TrendingUp,
  Clock,
  AlertTriangle,
  Star,
  Archive,
  Settings,
} from "lucide-react"

interface Project {
  id: string
  name: string
  description: string
  status: "active" | "on-hold" | "completed" | "archived"
  priority: "low" | "medium" | "high" | "critical"
  progress: number
  startDate: string
  endDate: string
  team: {
    id: string
    name: string
    role: string
    avatar: string
    initials: string
  }[]
  tasks: {
    total: number
    completed: number
    inProgress: number
    todo: number
  }
  budget: {
    allocated: number
    spent: number
  }
  tags: string[]
  favorite: boolean
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Mobile App v2.1",
    description: "Complete redesign of the mobile application with new features and improved UX",
    status: "active",
    priority: "high",
    progress: 75,
    startDate: "2024-10-01",
    endDate: "2024-12-15",
    team: [
      { id: "1", name: "John Doe", role: "Project Manager", avatar: "", initials: "JD" },
      { id: "2", name: "Sarah Chen", role: "UI/UX Designer", avatar: "", initials: "SC" },
      { id: "3", name: "Mike Johnson", role: "Frontend Developer", avatar: "", initials: "MJ" },
      { id: "4", name: "Alex Kim", role: "Backend Developer", avatar: "", initials: "AK" },
    ],
    tasks: { total: 24, completed: 18, inProgress: 4, todo: 2 },
    budget: { allocated: 50000, spent: 37500 },
    tags: ["mobile", "react-native", "redesign"],
    favorite: true,
  },
  {
    id: "2",
    name: "Website Redesign",
    description: "Modern website redesign with improved performance and accessibility",
    status: "active",
    priority: "medium",
    progress: 45,
    startDate: "2024-11-01",
    endDate: "2025-01-20",
    team: [
      { id: "2", name: "Sarah Chen", role: "Lead Designer", avatar: "", initials: "SC" },
      { id: "5", name: "Emma Wilson", role: "Frontend Developer", avatar: "", initials: "EW" },
      { id: "6", name: "David Brown", role: "Content Strategist", avatar: "", initials: "DB" },
    ],
    tasks: { total: 16, completed: 7, inProgress: 5, todo: 4 },
    budget: { allocated: 30000, spent: 13500 },
    tags: ["web", "react", "accessibility"],
    favorite: false,
  },
  {
    id: "3",
    name: "API Integration",
    description: "Integration with third-party APIs and microservices architecture",
    status: "active",
    priority: "high",
    progress: 90,
    startDate: "2024-09-15",
    endDate: "2024-12-10",
    team: [
      { id: "4", name: "Alex Kim", role: "Backend Lead", avatar: "", initials: "AK" },
      { id: "7", name: "Lisa Zhang", role: "DevOps Engineer", avatar: "", initials: "LZ" },
    ],
    tasks: { total: 8, completed: 7, inProgress: 1, todo: 0 },
    budget: { allocated: 25000, spent: 22500 },
    tags: ["api", "microservices", "integration"],
    favorite: false,
  },
  {
    id: "4",
    name: "Marketing Campaign",
    description: "Q1 2025 marketing campaign for product launch",
    status: "on-hold",
    priority: "medium",
    progress: 20,
    startDate: "2025-01-01",
    endDate: "2025-03-31",
    team: [
      { id: "8", name: "Rachel Green", role: "Marketing Manager", avatar: "", initials: "RG" },
      { id: "9", name: "Tom Wilson", role: "Content Creator", avatar: "", initials: "TW" },
    ],
    tasks: { total: 12, completed: 2, inProgress: 1, todo: 9 },
    budget: { allocated: 40000, spent: 8000 },
    tags: ["marketing", "campaign", "launch"],
    favorite: false,
  },
]

const statusColors = {
  active: "bg-green-500",
  "on-hold": "bg-yellow-500",
  completed: "bg-blue-500",
  archived: "bg-gray-500",
}

const priorityColors = {
  low: "bg-gray-500",
  medium: "bg-blue-500",
  high: "bg-orange-500",
  critical: "bg-red-500",
}

export function ProjectOverview() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const activeProjects = projects.filter((p) => p.status === "active")
  const completedProjects = projects.filter((p) => p.status === "completed")
  const onHoldProjects = projects.filter((p) => p.status === "on-hold")

  const handleProjectCreate = (newProject: Omit<Project, "id">) => {
    const project: Project = {
      ...newProject,
      id: Date.now().toString(),
    }
    setProjects([...projects, project])
  }

  const toggleFavorite = (projectId: string) => {
    setProjects(
      projects.map((project) => (project.id === projectId ? { ...project, favorite: !project.favorite } : project)),
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Manage and track your project portfolio</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Archive className="w-4 h-4 mr-2" />
            Archived
          </Button>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjects.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Array.from(new Set(projects.flatMap((p) => p.team.map((t) => t.id)))).length}
            </div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(activeProjects.reduce((acc, p) => acc + p.progress, 0) / activeProjects.length)}%
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+5%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Schedule</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activeProjects.filter((p) => new Date(p.endDate) > new Date()).length}
            </div>
            <p className="text-xs text-muted-foreground">
              {activeProjects.filter((p) => new Date(p.endDate) <= new Date()).length} overdue
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Project Tabs */}
      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">Active ({activeProjects.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedProjects.length})</TabsTrigger>
          <TabsTrigger value="on-hold">On Hold ({onHoldProjects.length})</TabsTrigger>
          <TabsTrigger value="all">All Projects ({projects.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active">
          <ProjectGrid projects={activeProjects} onToggleFavorite={toggleFavorite} />
        </TabsContent>

        <TabsContent value="completed">
          <ProjectGrid projects={completedProjects} onToggleFavorite={toggleFavorite} />
        </TabsContent>

        <TabsContent value="on-hold">
          <ProjectGrid projects={onHoldProjects} onToggleFavorite={toggleFavorite} />
        </TabsContent>

        <TabsContent value="all">
          <ProjectGrid projects={projects} onToggleFavorite={toggleFavorite} />
        </TabsContent>
      </Tabs>

      <ProjectCreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onProjectCreate={handleProjectCreate}
      />
    </div>
  )
}

interface ProjectGridProps {
  projects: Project[]
  onToggleFavorite: (projectId: string) => void
}

function ProjectGrid({ projects, onToggleFavorite }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card key={project.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  {project.favorite && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                </div>
                <CardDescription className="line-clamp-2">{project.description}</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Status and Priority */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${statusColors[project.status]}`} />
                <span className="text-sm capitalize">{project.status.replace("-", " ")}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${priorityColors[project.priority]}`} />
                <span className="text-sm capitalize">{project.priority}</span>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>

            {/* Tasks Summary */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Tasks</div>
                <div className="font-medium">
                  {project.tasks.completed}/{project.tasks.total}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Budget</div>
                <div className="font-medium">
                  ${(project.budget.spent / 1000).toFixed(0)}k/${(project.budget.allocated / 1000).toFixed(0)}k
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Team */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {project.team.slice(0, 3).map((member) => (
                    <Avatar key={member.id} className="w-6 h-6 border-2 border-background">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                    </Avatar>
                  ))}
                  {project.team.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <span className="text-xs">+{project.team.length - 3}</span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">{project.team.length} members</span>
              </div>

              <div className="flex items-center space-x-1">
                <Button variant="ghost" size="sm" onClick={() => onToggleFavorite(project.id)} className="h-8 w-8 p-0">
                  <Star
                    className={`w-4 h-4 ${project.favorite ? "text-yellow-500 fill-current" : "text-muted-foreground"}`}
                  />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Due Date */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Due {new Date(project.endDate).toLocaleDateString()}</span>
              </div>
              {new Date(project.endDate) <= new Date() && project.status === "active" && (
                <div className="flex items-center space-x-1 text-destructive">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Overdue</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
