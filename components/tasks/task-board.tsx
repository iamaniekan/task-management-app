"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { TaskCreateDialog } from "./task-create-dialog"
import { TaskDetailDialog } from "./task-detail-dialog"
import { Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high" | "critical"
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  project: string
  dueDate: string
  comments: number
  attachments: number
  labels: string[]
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Implement user authentication",
    description: "Add login and registration functionality with JWT tokens",
    status: "todo",
    priority: "high",
    assignee: { name: "John Doe", avatar: "", initials: "JD" },
    project: "Mobile App v2.1",
    dueDate: "2024-12-15",
    comments: 3,
    attachments: 2,
    labels: ["backend", "security"],
  },
  {
    id: "2",
    title: "Design dashboard wireframes",
    description: "Create wireframes for the new dashboard layout",
    status: "in-progress",
    priority: "medium",
    assignee: { name: "Sarah Chen", avatar: "", initials: "SC" },
    project: "Website Redesign",
    dueDate: "2024-12-12",
    comments: 1,
    attachments: 5,
    labels: ["design", "ui/ux"],
  },
  {
    id: "3",
    title: "Fix login bug",
    description: "Users can't login with special characters in password",
    status: "review",
    priority: "critical",
    assignee: { name: "Mike Johnson", avatar: "", initials: "MJ" },
    project: "Mobile App v2.1",
    dueDate: "2024-12-10",
    comments: 7,
    attachments: 1,
    labels: ["bug", "frontend"],
  },
  {
    id: "4",
    title: "Database migration script",
    description: "Create migration script for new user table structure",
    status: "done",
    priority: "high",
    assignee: { name: "Alex Kim", avatar: "", initials: "AK" },
    project: "API Integration",
    dueDate: "2024-12-08",
    comments: 2,
    attachments: 0,
    labels: ["database", "backend"],
  },
]

const columns = [
  { id: "todo", title: "To Do", color: "bg-slate-100 dark:bg-slate-800" },
  { id: "in-progress", title: "In Progress", color: "bg-blue-100 dark:bg-blue-900/20" },
  { id: "review", title: "Review", color: "bg-yellow-100 dark:bg-yellow-900/20" },
  { id: "done", title: "Done", color: "bg-green-100 dark:bg-green-900/20" },
]

const priorityColors = {
  low: "bg-gray-500",
  medium: "bg-blue-500",
  high: "bg-orange-500",
  critical: "bg-red-500",
}

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const getTasksByStatus = (status: string) => {
    return tasks.filter((task) => task.status === status)
  }

  const handleTaskCreate = (newTask: Omit<Task, "id">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
    }
    setTasks([...tasks, task])
  }

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
  }

  return (
    <div className="p-6 bg-gray-950/30 min-h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <div key={column.id} className="space-y-4">
            <div className="p-3 rounded-lg bg-gray-800/50 border border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-white text-sm">{column.title}</h3>
                <Badge variant="secondary" className="bg-gray-700 text-gray-300 text-xs">
                  {getTasksByStatus(column.id).length}
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              {getTasksByStatus(column.id).map((task) => (
                <Card
                  key={task.id}
                  className="cursor-pointer hover:bg-gray-800/50 transition-colors bg-gray-900/50 border-gray-800"
                  onClick={() => setSelectedTask(task)}
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${priorityColors[task.priority]}`} />
                          <span className="text-xs text-muted-foreground capitalize">{task.priority}</span>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit Task</DropdownMenuItem>
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem>Move to...</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <h4 className="font-medium text-sm leading-tight">{task.title}</h4>

                      <div className="flex flex-wrap gap-1">
                        {task.labels.map((label) => (
                          <Badge key={label} variant="outline" className="text-xs">
                            {label}
                          </Badge>
                        ))}
                      </div>

                      <p className="text-xs text-muted-foreground">{task.project}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                          {task.comments > 0 && (
                            <div className="flex items-center space-x-1">
                              <MessageSquare className="w-3 h-3" />
                              <span>{task.comments}</span>
                            </div>
                          )}
                          {task.attachments > 0 && (
                            <div className="flex items-center space-x-1">
                              <Paperclip className="w-3 h-3" />
                              <span>{task.attachments}</span>
                            </div>
                          )}
                        </div>
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button
                variant="ghost"
                className="w-full border-2 border-dashed border-gray-700 h-auto p-4 text-gray-400 hover:text-gray-300 hover:border-gray-600 hover:bg-gray-800/30"
                onClick={() => setCreateDialogOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          </div>
        ))}
      </div>

      <TaskCreateDialog open={createDialogOpen} onOpenChange={setCreateDialogOpen} onTaskCreate={handleTaskCreate} />

      {selectedTask && (
        <TaskDetailDialog
          task={selectedTask}
          open={!!selectedTask}
          onOpenChange={(open) => !open && setSelectedTask(null)}
          onTaskUpdate={handleTaskUpdate}
        />
      )}
    </div>
  )
}
