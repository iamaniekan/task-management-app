"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Menu,
  Bell,
  Settings,
  User,
  LogOut,
  HelpCircle,
  ChevronDown,
  MessageSquare,
  ExternalLink,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Users,
  Calendar,
} from "lucide-react"

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="h-16 bg-[#0f0f0f] border-b border-[#1a1a1a] flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onMenuClick}
          className="lg:hidden text-gray-300 hover:text-white hover:bg-[#1a1a1a]"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <div className="flex items-center space-x-3">
          <div className="h-6 w-6 rounded bg-[#3ecf8e] flex items-center justify-center">
            <span className="text-xs font-bold text-black">E</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-white hover:bg-[#1a1a1a] p-0 h-auto font-normal">
                <span className="text-lg font-medium">E-Commerce Platform</span>
                <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-80 bg-[#1a1a1a] border-[#2a2a2a]">
              <DropdownMenuLabel className="text-gray-300">Switch Project</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[#2a2a2a]" />
              <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-3">
                    <div className="h-6 w-6 rounded bg-[#3ecf8e] flex items-center justify-center">
                      <span className="text-xs font-bold text-black">E</span>
                    </div>
                    <div>
                      <p className="font-medium">E-Commerce Platform</p>
                      <p className="text-xs text-gray-500">24 active tasks • 5 team members</p>
                    </div>
                  </div>
                  <Badge className="bg-[#3ecf8e]/20 text-[#3ecf8e] border-[#3ecf8e]/30 text-xs">Active</Badge>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-3">
                    <div className="h-6 w-6 rounded bg-blue-500 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">M</span>
                    </div>
                    <div>
                      <p className="font-medium">Mobile App Redesign</p>
                      <p className="text-xs text-gray-500">12 active tasks • 3 team members</p>
                    </div>
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs">In Progress</Badge>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-3">
                    <div className="h-6 w-6 rounded bg-purple-500 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">A</span>
                    </div>
                    <div>
                      <p className="font-medium">API Integration</p>
                      <p className="text-xs text-gray-500">8 active tasks • 4 team members</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">Planning</Badge>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Badge className="bg-[#3ecf8e]/20 text-[#3ecf8e] border-[#3ecf8e]/30 hover:bg-[#3ecf8e]/30">Development</Badge>

        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
          <Users className="w-4 h-4 mr-2" />
          Team
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
          Sprint Feedback
        </Button>

        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
          <HelpCircle className="w-4 h-4" />
        </Button>

        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
          <MessageSquare className="w-4 h-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
              <Bell className="w-4 h-4" />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 flex items-center justify-center text-xs bg-red-500 text-white border-0">
                5
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-96 bg-[#1a1a1a] border-[#2a2a2a]">
            <DropdownMenuLabel className="text-gray-300 flex items-center justify-between">
              <span>Notifications</span>
              <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:text-white h-auto p-1">
                Mark all read
              </Button>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#2a2a2a]" />
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] p-4">
              <div className="flex items-start space-x-3 w-full">
                <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">High Priority Task Overdue</p>
                  <p className="text-xs text-gray-400 mt-1">Fix authentication bug - Due 2 days ago</p>
                  <p className="text-xs text-gray-500 mt-1">E-Commerce Platform</p>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] p-4">
              <div className="flex items-start space-x-3 w-full">
                <div className="w-8 h-8 bg-[#3ecf8e]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Task Completed</p>
                  <p className="text-xs text-gray-400 mt-1">Sarah completed "Update user dashboard UI"</p>
                  <p className="text-xs text-gray-500 mt-1">Mobile App Redesign • 2 hours ago</p>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] p-4">
              <div className="flex items-start space-x-3 w-full">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">New Team Member</p>
                  <p className="text-xs text-gray-400 mt-1">Alex Johnson joined E-Commerce Platform</p>
                  <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] p-4">
              <div className="flex items-start space-x-3 w-full">
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-orange-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Sprint Deadline Approaching</p>
                  <p className="text-xs text-gray-400 mt-1">Sprint 3 ends in 2 days - 3 tasks remaining</p>
                  <p className="text-xs text-gray-500 mt-1">E-Commerce Platform</p>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] p-4">
              <div className="flex items-start space-x-3 w-full">
                <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Task Assignment</p>
                  <p className="text-xs text-gray-400 mt-1">You were assigned "Implement payment gateway"</p>
                  <p className="text-xs text-gray-500 mt-1">API Integration • 1 day ago</p>
                </div>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* External link */}
        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
          <ExternalLink className="w-4 h-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
              <div className="w-7 h-7 bg-[#2a2a2a] rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">JD</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 bg-[#1a1a1a] border-[#2a2a2a]">
            <DropdownMenuLabel className="text-gray-300">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#2a2a2a] rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">JD</span>
                </div>
                <div>
                  <p className="font-medium text-white">John Doe</p>
                  <p className="text-xs text-gray-400">Senior Developer</p>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#2a2a2a]" />
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
              <User className="w-4 h-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-[#2a2a2a]" />
            <DropdownMenuItem className="text-gray-300 hover:bg-[#2a2a2a] hover:text-white">
              <LogOut className="w-4 h-4 mr-2" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
