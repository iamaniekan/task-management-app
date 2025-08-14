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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Mail } from "lucide-react"

interface UserInviteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onUserInvite: (userData: any) => void
}

const roles = [
  { value: "viewer", label: "Viewer", description: "Can view projects and tasks" },
  { value: "developer", label: "Developer", description: "Can manage tasks and code" },
  { value: "designer", label: "Designer", description: "Can manage design assets" },
  { value: "manager", label: "Manager", description: "Can manage projects and teams" },
  { value: "admin", label: "Admin", description: "Full system access" },
]

const departments = ["Engineering", "Design", "Product", "Marketing", "Sales", "HR", "Finance"]

const projects = ["Mobile App v2.1", "Website Redesign", "API Integration", "Marketing Campaign"]

export function UserInviteDialog({ open, onOpenChange, onUserInvite }: UserInviteDialogProps) {
  const [inviteMode, setInviteMode] = useState<"single" | "bulk">("single")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("viewer")
  const [department, setDepartment] = useState("")
  const [customMessage, setCustomMessage] = useState("")
  const [selectedProjects, setSelectedProjects] = useState<string[]>([])
  const [bulkEmails, setBulkEmails] = useState("")
  const [sendWelcomeEmail, setSendWelcomeEmail] = useState(true)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (inviteMode === "single") {
      onUserInvite({
        name,
        email,
        role,
        department,
        projects: selectedProjects,
      })
    } else {
      // Handle bulk invite
      const emails = bulkEmails
        .split("\n")
        .map((e) => e.trim())
        .filter((e) => e)

      emails.forEach((email) => {
        onUserInvite({
          name: email.split("@")[0], // Use email prefix as temporary name
          email,
          role,
          department,
          projects: selectedProjects,
        })
      })
    }

    // Reset form
    setName("")
    setEmail("")
    setRole("viewer")
    setDepartment("")
    setCustomMessage("")
    setSelectedProjects([])
    setBulkEmails("")
    setSendWelcomeEmail(true)
    onOpenChange(false)
  }

  const toggleProject = (projectId: string) => {
    setSelectedProjects((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId],
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Invite Team Members</DialogTitle>
          <DialogDescription>
            Send invitations to new team members and set up their access permissions.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Invite Mode Toggle */}
          <div className="flex items-center space-x-4">
            <Button
              type="button"
              variant={inviteMode === "single" ? "default" : "outline"}
              size="sm"
              onClick={() => setInviteMode("single")}
            >
              Single Invite
            </Button>
            <Button
              type="button"
              variant={inviteMode === "bulk" ? "default" : "outline"}
              size="sm"
              onClick={() => setInviteMode("bulk")}
            >
              Bulk Invite
            </Button>
          </div>

          {inviteMode === "single" ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  required
                />
              </div>
            </div>
          ) : (
            <div>
              <Label htmlFor="bulk-emails">Email Addresses</Label>
              <Textarea
                id="bulk-emails"
                value={bulkEmails}
                onChange={(e) => setBulkEmails(e.target.value)}
                placeholder="Enter email addresses, one per line:&#10;john@company.com&#10;sarah@company.com&#10;mike@company.com"
                rows={6}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">Enter one email address per line</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      <div>
                        <div className="font-medium">{r.label}</div>
                        <div className="text-xs text-muted-foreground">{r.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="department">Department</Label>
              <Select value={department} onValueChange={setDepartment} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Project Assignment */}
          <div>
            <Label>Assign to Projects (Optional)</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {projects.map((project) => (
                <div key={project} className="flex items-center space-x-2">
                  <Checkbox
                    id={project}
                    checked={selectedProjects.includes(project)}
                    onCheckedChange={() => toggleProject(project)}
                  />
                  <label htmlFor={project} className="text-sm cursor-pointer">
                    {project}
                  </label>
                </div>
              ))}
            </div>
            {selectedProjects.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {selectedProjects.map((project) => (
                  <Badge key={project} variant="secondary" className="text-xs">
                    {project}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Custom Message */}
          <div>
            <Label htmlFor="message">Custom Welcome Message (Optional)</Label>
            <Textarea
              id="message"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Add a personal welcome message..."
              rows={3}
            />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="welcome-email"
                checked={sendWelcomeEmail}
                onCheckedChange={(checked) => setSendWelcomeEmail(checked as boolean)}
              />
              <label htmlFor="welcome-email" className="text-sm cursor-pointer">
                Send welcome email with login instructions
              </label>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="text-sm font-medium mb-2 flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Invitation Preview
            </h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                <strong>To:</strong> {inviteMode === "single" ? email || "user@company.com" : "Multiple recipients"}
              </p>
              <p>
                <strong>Role:</strong> {roles.find((r) => r.value === role)?.label}
              </p>
              <p>
                <strong>Department:</strong> {department || "Not specified"}
              </p>
              {selectedProjects.length > 0 && (
                <p>
                  <strong>Projects:</strong> {selectedProjects.join(", ")}
                </p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {inviteMode === "single"
                ? "Send Invitation"
                : `Send ${bulkEmails.split("\n").filter((e) => e.trim()).length} Invitations`}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
