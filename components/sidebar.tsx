"use client"
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  BarChart3,
  Settings,
  FileText,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Bell,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import Link from "next/link"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

const navigationSections = [
  {
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
      { name: "Tasks", href: "/tasks", icon: CheckSquare },
      { name: "Projects", href: "/projects", icon: FolderOpen },
    ],
  },
  {
    items: [
      { name: "Team", href: "/team", icon: Users },
      { name: "Notifications", href: "/notifications", icon: Bell },
    ],
  },
  {
    items: [
      { name: "Analytics", href: "/analytics", icon: BarChart3 },
      { name: "Reports", href: "/reports", icon: FileText },
    ],
  },
  {
    items: [{ name: "Settings", href: "/settings", icon: Settings }],
  },
]

export function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />}

      <div
        className={`fixed inset-y-0 left-0 z-50 transform bg-[#0f0f0f] border-r border-[#1a1a1a] transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "w-16" : "w-64"}`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between px-4 border-b border-[#1a1a1a]">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="h-6 w-6 rounded bg-[#3ecf8e] flex items-center justify-center">
                  <CheckSquare className="h-4 w-4 text-black" />
                </div>
                <span className="text-sm font-medium text-white">TaskFlow</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleCollapse}
              className="hidden lg:flex h-6 w-6 p-0 text-gray-400 hover:text-white hover:bg-[#1a1a1a]"
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>

          <nav className="flex-1 py-4 overflow-y-auto">
            {navigationSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className={sectionIndex > 0 ? "mt-6" : ""}>
                <div className="space-y-1 px-3">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`group flex items-center rounded-md px-3 py-2 text-sm transition-colors ${
                          isActive ? "bg-[#1a1a1a] text-white" : "text-gray-300 hover:bg-[#1a1a1a] hover:text-white"
                        } ${isCollapsed ? "justify-center" : ""}`}
                        title={isCollapsed ? item.name : undefined}
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" />
                        {!isCollapsed && <span className="ml-3">{item.name}</span>}
                      </Link>
                    )
                  })}
                </div>
                {sectionIndex < navigationSections.length - 1 && (
                  <div className="mx-3 mt-4 border-t border-[#1a1a1a]" />
                )}
              </div>
            ))}
          </nav>

          <div className="border-t border-[#1a1a1a] p-4">
            <div className={`flex items-center ${isCollapsed ? "justify-center" : "space-x-3"}`}>
              <div className="h-8 w-8 rounded-full bg-[#3ecf8e] flex items-center justify-center">
                <User className="h-4 w-4 text-black" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">John Doe</p>
                  <p className="text-xs text-gray-400 truncate">john@company.com</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
