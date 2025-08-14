"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, X } from "lucide-react"
import { format } from "date-fns"

interface TaskCreateDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onTaskCreate: (task: any) => void
}

const projects = ["Mobile App v2.1", "Website Redesign", "API Integration", "Marketing Campaign"]

const priorities = [
  { value: "low", label: "Low", color: "bg-gray-500" },
  { value: "medium", label: "Medium", color: "bg-blue-500" },
  { value: "high", label: "High", color: "bg-orange-500" },
  { value: "critical", label: "Critical", color: "bg-red-500" },
]

const teamMembers = [
  { value: "john-doe", label: "John Doe", initials: "JD" },
  { value: "sarah-chen", label: "Sarah Chen", initials: "SC" },
  { value: "mike-johnson", label: "Mike Johnson", initials: "MJ" },
  { value: "alex-kim", label: "Alex Kim", initials: "AK" },
]

const availableLabels = [
  "frontend",
  "backend",
  "design",
  "ui/ux",
  "bug",
  "feature",
  "security",
  "database",
  "api",
  "testing",
]

export function TaskCreateDialog({ open, onOpenChange, onTaskCreate }: TaskCreateDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [project, setProject] = useState("")
  const [priority, setPriority] = useState("medium")
  const [assignee, setAssignee] = useState("")
  const [dueDate, setDueDate] = useState<Date>()
  const [labels, setLabels] = useState<string[]>([])
  const [newLabel, setNewLabel] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const selectedAssignee = teamMembers.find((member) => member.value === assignee)

    onTaskCreate({
      title,
      description,
      status: "todo",
      priority,
      assignee: {
        name: selectedAssignee?.label || "Unassigned",
        avatar: "",
        initials: selectedAssignee?.initials || "UN",
      },
      project,
      dueDate: dueDate?.toISOString().split("T")[0] || new Date().toISOString().split("T")[0],
      comments: 0,
      attachments: 0,
      labels,
    })

    // Reset form
    setTitle("")
    setDescription("")
    setProject("")
    setPriority("medium")
    setAssignee("")
    setDueDate(undefined)
    setLabels([])
    setNewLabel("")
    onOpenChange(false)
  }

  const addLabel = (label: string) => {
    if (label && !labels.includes(label)) {
      setLabels([...labels, label])
    }
    setNewLabel("")
  }

  const removeLabel = (labelToRemove: string) => {
    setLabels(labels.filter((label) => label !== labelToRemove))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>Add a new task to your project. Fill in the details below.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="title">Task Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title..."
                required
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="project">Project</Label>
              <Select value={project} onValueChange={setProject} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((proj) => (
                    <SelectItem key={proj} value={proj}>
                      {proj}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${p.color}`} />
                        <span>{p.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="assignee">Assignee</Label>
              <Select value={assignee} onValueChange={setAssignee}>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  {teamMembers.map((member) => (
                    <SelectItem key={member.value} value={member.value}>
                      {member.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Due Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dueDate} onSelect={setDueDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="col-span-2">
              <Label>Labels</Label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {labels.map((label) => (
                    <Badge key={label} variant="secondary" className="flex items-center gap-1">
                      {label}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => removeLabel(label)} />
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Add label..."
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addLabel(newLabel)
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={() => addLabel(newLabel)}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {availableLabels
                    .filter((label) => !labels.includes(label))
                    .map((label) => (
                      <Badge
                        key={label}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => addLabel(label)}
                      >
                        {label}
                      </Badge>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Task</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
