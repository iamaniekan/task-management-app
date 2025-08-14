"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { UserInviteDialog } from "./user-invite-dialog"
import { UserProfileDialog } from "./user-profile-dialog"
import { Search, Filter, MoreHorizontal, Users, UserPlus, Shield, Clock, CheckCircle, Activity } from "lucide-react"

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

const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@company.com",
    avatar: "",
    initials: "JD",
    role: "admin",
    status: "active",
    department: "Engineering",
    joinDate: "2023-01-15",
    lastActive: "2 minutes ago",
    tasksAssigned: 12,
    tasksCompleted: 45,
    projects: ["Mobile App v2.1", "API Integration"],
    phone: "+1 (555) 123-4567",
    timezone: "PST",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah@company.com",
    avatar: "",
    initials: "SC",
    role: "designer",
    status: "active",
    department: "Design",
    joinDate: "2023-03-20",
    lastActive: "1 hour ago",
    tasksAssigned: 8,
    tasksCompleted: 32,
    projects: ["Website Redesign", "Mobile App v2.1"],
    phone: "+1 (555) 234-5678",
    timezone: "PST",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@company.com",
    avatar: "",
    initials: "MJ",
    role: "developer",
    status: "active",
    department: "Engineering",
    joinDate: "2023-02-10",
    lastActive: "30 minutes ago",
    tasksAssigned: 15,
    tasksCompleted: 38,
    projects: ["Mobile App v2.1", "Website Redesign"],
    phone: "+1 (555) 345-6789",
    timezone: "EST",
  },
  {
    id: "4",
    name: "Alex Kim",
    email: "alex@company.com",
    avatar: "",
    initials: "AK",
    role: "developer",
    status: "active",
    department: "Engineering",
    joinDate: "2023-01-05",
    lastActive: "5 minutes ago",
    tasksAssigned: 10,
    tasksCompleted: 52,
    projects: ["API Integration"],
    phone: "+1 (555) 456-7890",
    timezone: "PST",
  },
  {
    id: "5",
    name: "Emma Wilson",
    email: "emma@company.com",
    avatar: "",
    initials: "EW",
    role: "manager",
    status: "active",
    department: "Product",
    joinDate: "2022-11-15",
    lastActive: "1 day ago",
    tasksAssigned: 6,
    tasksCompleted: 28,
    projects: ["Website Redesign", "Marketing Campaign"],
    phone: "+1 (555) 567-8901",
    timezone: "CST",
  },
  {
    id: "6",
    name: "David Brown",
    email: "david@company.com",
    avatar: "",
    initials: "DB",
    role: "viewer",
    status: "pending",
    department: "Marketing",
    joinDate: "2024-12-01",
    lastActive: "Never",
    tasksAssigned: 0,
    tasksCompleted: 0,
    projects: [],
    timezone: "EST",
  },
]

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

const rolePermissions = {
  admin: ["All permissions", "User management", "Project creation", "System settings"],
  manager: ["Project management", "Team oversight", "Task assignment", "Reports"],
  developer: ["Task management", "Code repositories", "Development tools"],
  designer: ["Design tools", "Asset management", "Design reviews"],
  viewer: ["View only", "Basic reporting"],
}

export function TeamManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false)
  const [profileDialogOpen, setProfileDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.department.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  const handleUserInvite = (userData: any) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      avatar: "",
      initials: userData.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase(),
      status: "pending",
      joinDate: new Date().toISOString().split("T")[0],
      lastActive: "Never",
      tasksAssigned: 0,
      tasksCompleted: 0,
      projects: [],
      timezone: "PST",
    }
    setUsers([...users, newUser])
  }

  const handleRoleChange = (userId: string, newRole: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, role: newRole as User["role"] } : user)))
  }

  const handleStatusChange = (userId: string, newStatus: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, status: newStatus as User["status"] } : user)))
  }

  const openUserProfile = (user: User) => {
    setSelectedUser(user)
    setProfileDialogOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Team Management</h1>
          <p className="text-muted-foreground">Manage your team members, roles, and permissions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Users className="w-4 h-4 mr-2" />
            Bulk Actions
          </Button>
          <Button onClick={() => setInviteDialogOpen(true)}>
            <UserPlus className="w-4 h-4 mr-2" />
            Invite User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+2</span> this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">
              {users.filter((u) => u.status === "pending").length} pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Array.from(new Set(users.map((u) => u.department))).length}</div>
            <p className="text-xs text-muted-foreground">Across organization</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Tasks</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(users.reduce((acc, u) => acc + u.tasksAssigned, 0) / users.length)}
            </div>
            <p className="text-xs text-muted-foreground">Per user</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="designer">Designer</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* User Management Tabs */}
      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">Users ({filteredUsers.length})</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>Manage user accounts, roles, and access permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Tasks</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${roleColors[user.role]}`} />
                          <span className="capitalize">{user.role}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${statusColors[user.status]}`} />
                          <span className="capitalize">{user.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>{user.department}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{user.tasksAssigned} assigned</div>
                          <div className="text-muted-foreground">{user.tasksCompleted} completed</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1 text-sm">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span>{user.lastActive}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openUserProfile(user)}>View Profile</DropdownMenuItem>
                            <DropdownMenuItem>Edit User</DropdownMenuItem>
                            <DropdownMenuItem>Change Role</DropdownMenuItem>
                            <DropdownMenuItem>Reset Password</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(rolePermissions).map(([role, permissions]) => (
              <Card key={role}>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${roleColors[role as keyof typeof roleColors]}`} />
                    <CardTitle className="capitalize">{role}</CardTitle>
                  </div>
                  <CardDescription>{users.filter((u) => u.role === role).length} users with this role</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {permissions.map((permission) => (
                      <div key={permission} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>{permission}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="departments">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from(new Set(users.map((u) => u.department))).map((department) => {
              const deptUsers = users.filter((u) => u.department === department)
              return (
                <Card key={department}>
                  <CardHeader>
                    <CardTitle>{department}</CardTitle>
                    <CardDescription>{deptUsers.length} team members</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {deptUsers.slice(0, 5).map((user) => (
                        <div key={user.id} className="flex items-center space-x-3">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium truncate">{user.name}</div>
                            <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
                          </div>
                        </div>
                      ))}
                      {deptUsers.length > 5 && (
                        <div className="text-sm text-muted-foreground">+{deptUsers.length - 5} more</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <UserInviteDialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen} onUserInvite={handleUserInvite} />

      {selectedUser && (
        <UserProfileDialog
          user={selectedUser}
          open={profileDialogOpen}
          onOpenChange={setProfileDialogOpen}
          onUserUpdate={(updatedUser) => {
            setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)))
            setSelectedUser(updatedUser)
          }}
        />
      )}
    </div>
  )
}
