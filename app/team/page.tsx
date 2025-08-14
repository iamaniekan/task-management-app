"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function TeamPage() {
  const teamMembers = [
    {
      id: 1,
      name: "aniekantbc@gmail.com",
      email: "aniekantbc@gmail.com",
      role: "Owner",
      avatar: "/placeholder.svg?height=32&width=32",
      mfaEnabled: false,
      isYou: true,
    },
    {
      id: 2,
      name: "john.doe@company.com",
      email: "john.doe@company.com",
      role: "Developer",
      avatar: "/placeholder.svg?height=32&width=32",
      mfaEnabled: true,
      isYou: false,
    },
    {
      id: 3,
      name: "sarah.wilson@company.com",
      email: "sarah.wilson@company.com",
      role: "Designer",
      avatar: "/placeholder.svg?height=32&width=32",
      mfaEnabled: true,
      isYou: false,
    },
  ]

  return (
    <AppLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-medium text-white">Team</h1>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              Docs
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Invite member
            </Button>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Filter members"
              className="pl-10 bg-transparent border-gray-700 text-white placeholder:text-gray-400 focus:border-gray-600"
            />
          </div>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden">
          <div className="grid grid-cols-4 gap-4 px-6 py-3 bg-gray-900/30 border-b border-gray-800">
            <div className="text-sm font-medium text-gray-300">User</div>
            <div className="text-sm font-medium text-gray-300">Enabled MFA</div>
            <div className="text-sm font-medium text-gray-300">Role</div>
            <div></div>
          </div>

          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-gray-800 last:border-b-0 hover:bg-gray-900/30"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-gray-700 text-gray-300 text-xs">
                    {member.email.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white">{member.email}</span>
                  {member.isYou && (
                    <Badge variant="secondary" className="bg-gray-700 text-gray-300 text-xs px-2 py-0">
                      You
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-400">{member.mfaEnabled ? "Enabled" : "Disabled"}</span>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-300">{member.role}</span>
              </div>
              <div className="flex items-center justify-end">
                {!member.isYou && (
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-800">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                )}
                {member.isYou && (
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-800">
                    Leave team
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-sm text-gray-400">
          {teamMembers.length} user{teamMembers.length !== 1 ? "s" : ""}
        </div>
      </div>
    </AppLayout>
  )
}
