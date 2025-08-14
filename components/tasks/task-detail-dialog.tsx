"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MessageSquare, Send, Edit, Trash2 } from "lucide-react"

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

interface TaskDetailDialogProps {
  task: Task
  open: boolean
  onOpenChange: (open: boolean) => void
  onTaskUpdate: (task: Task) => void
}

const statusOptions = [
  { value: "todo", label: "To Do", color: "bg-gray-500" },
  { value: "in-progress", label: "In Progress", color: "bg-[hsl(153,60%,53%)]" },
  { value: "review", label: "Review", color: "bg-yellow-500" },
  { value: "done", label: "Done", color: "bg-[hsl(153,60%,53%)]" },
]

const priorityColors = {
  low: "bg-gray-500",
  medium: "bg-blue-500",
  high: "bg-orange-500",
  critical: "bg-red-500",
}

const mockComments = [
  {
    id: "1",
    author: { name: "Sarah Chen", initials: "SC", avatar: "" },
    content: "I've started working on the wireframes. Should have the first draft ready by tomorrow.",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    author: { name: "Mike Johnson", initials: "MJ", avatar: "" },
    content: "Great! Make sure to include the mobile responsive layouts as well.",
    timestamp: "1 hour ago",
  },
  {
    id: "3",
    author: { name: "John Doe", initials: "JD", avatar: "" },
    content: "Added some reference designs to the attachments. Let me know if you need anything else.",
    timestamp: "30 minutes ago",
  },
]

const mockActivity = [
  {
    id: "1",
    type: "status_change",
    author: "Sarah Chen",
    content: "moved this task from To Do to In Progress",
    timestamp: "3 hours ago",
  },
  {
    id: "2",
    type: "comment",
    author: "Mike Johnson",
    content: "added a comment",
    timestamp: "1 hour ago",
  },
  {
    id: "3",
    type: "attachment",
    author: "John Doe",
    content: "added 2 attachments",
    timestamp: "30 minutes ago",
  },
]

export function TaskDetailDialog({ task, open, onOpenChange, onTaskUpdate }: TaskDetailDialogProps) {
  const [newComment, setNewComment] = useState("")
  const [currentTask, setCurrentTask] = useState(task)

  const handleStatusChange = (newStatus: string) => {
    const updatedTask = { ...currentTask, status: newStatus as Task["status"] }
    setCurrentTask(updatedTask)
    onTaskUpdate(updatedTask)
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      // In a real app, this would add the comment to the database
      setNewComment("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] bg-gray-950 border-gray-200/10">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <DialogTitle className="text-xl text-white">{currentTask.title}</DialogTitle>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>{currentTask.project}</span>
                <span>•</span>
                <span>Task #{currentTask.id}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Description */}
            <div>
              <h3 className="font-medium mb-2 text-white">Description</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{currentTask.description}</p>
            </div>

            {/* Comments */}
            <div>
              <h3 className="font-medium mb-4 flex items-center text-white">
                <MessageSquare className="w-4 h-4 mr-2" />
                Comments ({mockComments.length})
              </h3>

              <div className="space-y-4">
                {mockComments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={comment.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs bg-gray-700 text-gray-300">
                        {comment.author.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-white">{comment.author.name}</span>
                        <span className="text-xs text-gray-400">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-300">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Comment */}
              <div className="mt-4 space-y-2">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows={3}
                  className="bg-gray-900/50 border-gray-200/10 text-white placeholder:text-gray-400 focus:border-gray-200/20"
                />
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    onClick={handleAddComment}
                    className="bg-[hsl(153,60%,53%)] hover:bg-[hsl(153,60%,48%)] text-white border-0"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-white">Status</h4>
              <Select value={currentTask.status} onValueChange={handleStatusChange}>
                <SelectTrigger className="bg-gray-900/50 border-gray-200/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-200/10">
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value} className="text-white hover:bg-gray-800">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${status.color}`} />
                        <span>{status.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Priority */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-white">Priority</h4>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${priorityColors[currentTask.priority]}`} />
                <span className="text-sm capitalize text-gray-300">{currentTask.priority}</span>
              </div>
            </div>

            {/* Assignee */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-white">Assignee</h4>
              <div className="flex items-center space-x-2">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={currentTask.assignee.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-xs bg-gray-700 text-gray-300">
                    {currentTask.assignee.initials}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-gray-300">{currentTask.assignee.name}</span>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-white">Due Date</h4>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{new Date(currentTask.dueDate).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Labels */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-white">Labels</h4>
              <div className="flex flex-wrap gap-1">
                {currentTask.labels.map((label) => (
                  <Badge key={label} variant="outline" className="text-xs border-gray-200/10 text-gray-300">
                    {label}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator className="border-gray-200/10" />

            {/* Activity */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-white">Recent Activity</h4>
              <ScrollArea className="h-32">
                <div className="space-y-2">
                  {mockActivity.map((activity) => (
                    <div key={activity.id} className="text-xs text-gray-400">
                      <span className="font-medium text-gray-300">{activity.author}</span> {activity.content}
                      <div className="text-xs text-gray-500 mt-1">{activity.timestamp}</div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
