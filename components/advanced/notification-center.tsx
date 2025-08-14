"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Bell,
  Check,
  X,
  Settings,
  MessageSquare,
  AlertTriangle,
  CheckSquare,
  Users,
  Calendar,
  Clock,
} from "lucide-react"

interface Notification {
  id: string
  type: "task_assigned" | "task_completed" | "comment" | "mention" | "due_date" | "project_update"
  title: string
  message: string
  timestamp: string
  read: boolean
  priority: "low" | "medium" | "high"
  sender?: {
    name: string
    avatar: string
    initials: string
  }
  actionUrl?: string
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "task_assigned",
    title: "New task assigned",
    message: "You have been assigned to 'Fix login authentication bug'",
    timestamp: "2 minutes ago",
    read: false,
    priority: "high",
    sender: { name: "Sarah Chen", avatar: "", initials: "SC" },
    actionUrl: "/tasks/123",
  },
  {
    id: "2",
    type: "comment",
    title: "New comment on your task",
    message: "Mike Johnson commented on 'Database migration script'",
    timestamp: "15 minutes ago",
    read: false,
    priority: "medium",
    sender: { name: "Mike Johnson", avatar: "", initials: "MJ" },
    actionUrl: "/tasks/456",
  },
  {
    id: "3",
    type: "due_date",
    title: "Task due soon",
    message: "'Implement user dashboard' is due in 2 hours",
    timestamp: "1 hour ago",
    read: true,
    priority: "high",
    actionUrl: "/tasks/789",
  },
  {
    id: "4",
    type: "project_update",
    title: "Project milestone completed",
    message: "Mobile App v2.1 has reached 75% completion",
    timestamp: "3 hours ago",
    read: true,
    priority: "medium",
    actionUrl: "/projects/mobile-app",
  },
  {
    id: "5",
    type: "mention",
    title: "You were mentioned",
    message: "Alex Kim mentioned you in a comment",
    timestamp: "5 hours ago",
    read: false,
    priority: "medium",
    sender: { name: "Alex Kim", avatar: "", initials: "AK" },
    actionUrl: "/tasks/321",
  },
]

const notificationIcons = {
  task_assigned: CheckSquare,
  task_completed: Check,
  comment: MessageSquare,
  mention: MessageSquare,
  due_date: Clock,
  project_update: Users,
}

const priorityColors = {
  low: "bg-gray-500",
  medium: "bg-blue-500",
  high: "bg-orange-500",
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    taskAssignments: true,
    taskComments: true,
    dueDates: true,
    projectUpdates: true,
    mentions: true,
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const getNotificationsByType = (type: string) => {
    return notifications.filter((n) => n.type === type)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center">
            <Bell className="w-6 h-6 mr-2 text-primary" />
            Notifications
            {unreadCount > 0 && <Badge className="ml-2 bg-destructive">{unreadCount}</Badge>}
          </h1>
          <p className="text-muted-foreground">Stay updated with your tasks and projects</p>
        </div>
        <div className="flex items-center space-x-2">
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark All Read
            </Button>
          )}
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">{notifications.length - unreadCount} read</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.filter((n) => n.priority === "high").length}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">All notifications</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <Check className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">Actions taken</p>
          </CardContent>
        </Card>
      </div>

      {/* Notification Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="tasks">
            Tasks ({getNotificationsByType("task_assigned").length + getNotificationsByType("task_completed").length})
          </TabsTrigger>
          <TabsTrigger value="comments">
            Comments ({getNotificationsByType("comment").length + getNotificationsByType("mention").length})
          </TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Notifications</CardTitle>
              <CardDescription>Complete list of your notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-4">
                  {notifications.map((notification) => {
                    const Icon = notificationIcons[notification.type]
                    return (
                      <div
                        key={notification.id}
                        className={`p-4 border rounded-lg transition-colors ${
                          !notification.read ? "bg-muted/50 border-primary/20" : "hover:bg-muted/30"
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            {notification.sender ? (
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={notification.sender.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="text-xs">{notification.sender.initials}</AvatarFallback>
                              </Avatar>
                            ) : (
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon className="w-4 h-4 text-primary" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 space-y-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="text-sm font-medium">{notification.title}</h4>
                              {!notification.read && <div className="w-2 h-2 bg-primary rounded-full" />}
                              <div className={`w-2 h-2 rounded-full ${priorityColors[notification.priority]}`} />
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                            <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                          </div>

                          <div className="flex items-center space-x-1">
                            {!notification.read && (
                              <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                                <Check className="w-4 h-4" />
                              </Button>
                            )}
                            <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="unread">
          <Card>
            <CardHeader>
              <CardTitle>Unread Notifications</CardTitle>
              <CardDescription>Notifications that require your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications
                  .filter((n) => !n.read)
                  .map((notification) => {
                    const Icon = notificationIcons[notification.type]
                    return (
                      <div key={notification.id} className="p-4 border border-primary/20 bg-muted/50 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            {notification.sender ? (
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={notification.sender.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="text-xs">{notification.sender.initials}</AvatarFallback>
                              </Avatar>
                            ) : (
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon className="w-4 h-4 text-primary" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 space-y-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="text-sm font-medium">{notification.title}</h4>
                              <div className="w-2 h-2 bg-primary rounded-full" />
                              <div className={`w-2 h-2 rounded-full ${priorityColors[notification.priority]}`} />
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                            <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                          </div>

                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            Mark Read
                          </Button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how and when you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Delivery Methods</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Notification Types</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Task Assignments</Label>
                      <p className="text-sm text-muted-foreground">When tasks are assigned to you</p>
                    </div>
                    <Switch
                      checked={settings.taskAssignments}
                      onCheckedChange={(checked) => setSettings({ ...settings, taskAssignments: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Comments & Mentions</Label>
                      <p className="text-sm text-muted-foreground">When someone comments or mentions you</p>
                    </div>
                    <Switch
                      checked={settings.mentions}
                      onCheckedChange={(checked) => setSettings({ ...settings, mentions: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Due Date Reminders</Label>
                      <p className="text-sm text-muted-foreground">Reminders for upcoming due dates</p>
                    </div>
                    <Switch
                      checked={settings.dueDates}
                      onCheckedChange={(checked) => setSettings({ ...settings, dueDates: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Project Updates</Label>
                      <p className="text-sm text-muted-foreground">Updates on project progress and milestones</p>
                    </div>
                    <Switch
                      checked={settings.projectUpdates}
                      onCheckedChange={(checked) => setSettings({ ...settings, projectUpdates: checked })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
