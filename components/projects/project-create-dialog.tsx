"use client"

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
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, X, Users } from "lucide-react"
import { format } from "date-fns"

interface ProjectCreateDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onProjectCreate: (project: any) => void
}

const projectTemplates = [
  { id: "blank", name: "Blank Project", description: "Start from scratch" },
  { id: "web-app", name: "Web Application", description: "Frontend and backend development" },
  { id: "mobile-app", name: "Mobile App", description: "iOS and Android development" },
  { id: "marketing", name: "Marketing Campaign", description: "Marketing and promotional activities" },
  { id: "design", name: "Design Project", description: "UI/UX and visual design work" },
]

const priorities = [
  { value: "low", label: "Low", color: "bg-gray-500" },
  { value: "medium", label: "Medium", color: "bg-blue-500" },
  { value: "high", label: "High", color: "bg-orange-500" },
  { value: "critical", label: "Critical", color: "bg-red-500" },
]

const teamMembers = [
  { id: "1", name: "John Doe", role: "Project Manager", initials: "JD" },
  { id: "2", name: "Sarah Chen", role: "UI/UX Designer", initials: "SC" },
  { id: "3", name: "Mike Johnson", role: "Frontend Developer", initials: "MJ" },
  { id: "4", name: "Alex Kim", role: "Backend Developer", initials: "AK" },
  { id: "5", name: "Emma Wilson", role: "Frontend Developer", initials: "EW" },
  { id: "6", name: "David Brown", role: "Content Strategist", initials: "DB" },
  { id: "7", name: "Lisa Zhang", role: "DevOps Engineer", initials: "LZ" },
  { id: "8", name: "Rachel Green", role: "Marketing Manager", initials: "RG" },
]

const availableTags = [
  "web",
  "mobile",
  "api",
  "design",
  "marketing",
  "frontend",
  "backend",
  "react",
  "react-native",
  "nodejs",
  "python",
  "campaign",
  "launch",
  "redesign",
]

export function ProjectCreateDialog({ open, onOpenChange, onProjectCreate }: ProjectCreateDialogProps) {
  const [step, setStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("medium")
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [budget, setBudget] = useState("")
  const [selectedTeam, setSelectedTeam] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")

  const handleSubmit = () => {
    const selectedMembers = teamMembers.filter((member) => selectedTeam.includes(member.id))

    onProjectCreate({
      name,
      description,
      status: "active",
      priority,
      progress: 0,
      startDate: startDate?.toISOString().split("T")[0] || new Date().toISOString().split("T")[0],
      endDate: endDate?.toISOString().split("T")[0] || new Date().toISOString().split("T")[0],
      team: selectedMembers.map((member) => ({
        id: member.id,
        name: member.name,
        role: member.role,
        avatar: "",
        initials: member.initials,
      })),
      tasks: { total: 0, completed: 0, inProgress: 0, todo: 0 },
      budget: { allocated: Number.parseInt(budget) || 0, spent: 0 },
      tags,
      favorite: false,
    })

    // Reset form
    setStep(1)
    setSelectedTemplate("")
    setName("")
    setDescription("")
    setPriority("medium")
    setStartDate(undefined)
    setEndDate(undefined)
    setBudget("")
    setSelectedTeam([])
    setTags([])
    setNewTag("")
    onOpenChange(false)
  }

  const addTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
    }
    setNewTag("")
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const toggleTeamMember = (memberId: string) => {
    setSelectedTeam((prev) => (prev.includes(memberId) ? prev.filter((id) => id !== memberId) : [...prev, memberId]))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            {step === 1 && "Choose a template to get started quickly"}
            {step === 2 && "Set up your project details and timeline"}
            {step === 3 && "Add team members and configure settings"}
          </DialogDescription>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectTemplates.map((template) => (
                <div
                  key={template.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedTemplate === template.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <h3 className="font-medium">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="name">Project Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter project name..."
                  required
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your project..."
                  rows={3}
                />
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
                <Label>Budget (USD)</Label>
                <Input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="50000" type="number" />
              </div>

              <div>
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP") : "Pick start date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "PPP") : "Pick end date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            {/* Team Selection */}
            <div>
              <Label className="flex items-center space-x-2 mb-3">
                <Users className="w-4 h-4" />
                <span>Team Members</span>
              </Label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={member.id}
                      checked={selectedTeam.includes(member.id)}
                      onCheckedChange={() => toggleTeamMember(member.id)}
                    />
                    <label htmlFor={member.id} className="text-sm cursor-pointer flex-1">
                      <div className="font-medium">{member.name}</div>
                      <div className="text-muted-foreground text-xs">{member.role}</div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <Label>Tags</Label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => removeTag(tag)} />
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add tag..."
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addTag(newTag)
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={() => addTag(newTag)}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {availableTags
                    .filter((tag) => !tags.includes(tag))
                    .map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => addTag(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <div className="flex items-center justify-between w-full">
            <div className="flex space-x-1">
              {[1, 2, 3].map((stepNumber) => (
                <div
                  key={stepNumber}
                  className={`w-2 h-2 rounded-full ${stepNumber <= step ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>
            <div className="flex space-x-2">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              {step < 3 ? (
                <Button onClick={() => setStep(step + 1)} disabled={step === 1 && !selectedTemplate}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!name}>
                  Create Project
                </Button>
              )}
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
