"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, Calendar, MapPin, Clock, CheckSquare, Edit, Shield, Settings } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  avatar: string
  initials: string
  role: "admin" | "manager" | "developer" | "designer" | "viewer"
  status: "active" | "inactive" | "pending"
  department: string
  joinDate: string
  lastActive: string
  tasksAssigned: number
  tasksCompleted: number
  projects: string[]
  phone?: string
  timezone: string
}

interface UserProfileDialogProps {
  user: User
  open: boolean
  onOpenChange: (open: boolean) => void
  onUserUpdate: (user: User) => void
}

const roleColors = {
  admin: "bg-red-500",
  manager: "bg-blue-500",
  developer: "bg-green-500",
  designer: "bg-purple-500",
  viewer: "bg-gray-500",
}

const statusColors = {
  active: "bg-green-500",
  inactive: "bg-gray-500",
  pending: "bg-yellow-500",
}

const mockActivity = [
  {
    id: "1",
    type: "task_completed",
    description: "Completed task: Fix login authentication bug",
    timestamp: "2 hours ago",
    project: "Mobile App v2.1",
  },
  {
    id: "2",
    type: "comment",
    description: "Added comment on: Database migration script",
    timestamp: "4 hours ago",
    project: "API Integration",
  },
  {
    id: "3",
    type: "task_assigned",
    description: "Was assigned: Implement user dashboard",
    timestamp: "1 day ago",
    project: "Website Redesign",
  },
  {
    id: "4",
    type: "project_joined",
    description: "Joined project: Mobile App v2.1",
    timestamp: "3 days ago",
    project: "Mobile App v2.1",
  },
]

const mockStats = {
  tasksThisWeek: 8,
  tasksThisMonth: 24,
  avgCompletionTime: "2.3 days",
  projectsActive: 3,
  collaborators: 12,
  commentsPosted: 45,
}

export function UserProfileDialog({ user, open, onOpenChange, onUserUpdate }: UserProfileDialogProps) {
  const [currentUser, setCurrentUser] = useState(user)

  const completionRate = Math.round(
    (currentUser.tasksCompleted / (currentUser.tasksCompleted + currentUser.tasksAssigned)) * 100,
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={currentUser.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-lg">{currentUser.initials}</AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle className="text-2xl">{currentUser.name}</DialogTitle>
                <div className="flex items-center space-x-2 mt-1">
                  <div className={`w-2 h-2 rounded-full ${roleColors[currentUser.role]}`} />
                  <span className="text-sm capitalize">{currentUser.role}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-sm">{currentUser.department}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="permissions">Permissions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Email</div>
                      <div className="text-sm text-muted-foreground">{currentUser.email}</div>
                    </div>
                  </div>
                  {currentUser.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="text-sm font-medium">Phone</div>
                        <div className="text-sm text-muted-foreground">{currentUser.phone}</div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Timezone</div>
                      <div className="text-sm text-muted-foreground">{currentUser.timezone}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Join Date</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(currentUser.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Last Active</div>
                      <div className="text-sm text-muted-foreground">{currentUser.lastActive}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Task Completion Rate</span>
                      <span className="font-medium">{completionRate}%</span>
                    </div>
                    <Progress value={completionRate} className="h-2" />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Tasks Assigned</div>
                      <div className="text-lg font-semibold">{currentUser.tasksAssigned}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Tasks Completed</div>
                      <div className="text-lg font-semibold">{currentUser.tasksCompleted}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Active Projects</div>
                      <div className="text-lg font-semibold">{currentUser.projects.length}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Avg. Time</div>
                      <div className="text-lg font-semibold">{mockStats.avgCompletionTime}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Status & Role */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Status & Role</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm font-medium mb-2">Current Status</div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${statusColors[currentUser.status]}`} />
                      <span className="capitalize">{currentUser.status}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-2">Role</div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${roleColors[currentUser.role]}`} />
                      <span className="capitalize">{currentUser.role}</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-2">Department</div>
                    <span>{currentUser.department}</span>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-2">Projects</div>
                    <div className="space-y-1">
                      {currentUser.projects.map((project) => (
                        <Badge key={project} variant="outline" className="text-xs">
                          {project}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest actions and updates from {currentUser.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm">{activity.description}</p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span>{activity.timestamp}</span>
                          <span>•</span>
                          <span>{activity.project}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentUser.projects.map((project) => (
                <Card key={project}>
                  <CardHeader>
                    <CardTitle className="text-lg">{project}</CardTitle>
                    <CardDescription>Active project member</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Tasks</div>
                          <div className="font-medium">8/12</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Role</div>
                          <div className="font-medium capitalize">{currentUser.role}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="permissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Role Permissions
                </CardTitle>
                <CardDescription>Current permissions for {currentUser.role} role</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Project Management</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>View projects</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>Create tasks</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>Edit assigned tasks</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Team Collaboration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>Comment on tasks</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>View team members</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-green-500" />
                        <span>Share files</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
