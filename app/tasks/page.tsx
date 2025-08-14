"use client"
import { AppLayout } from "@/components/app-layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TaskBoard } from "@/components/tasks/task-board"
import { TaskListView } from "@/components/tasks/task-list-view"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LayoutGrid, List, Search, Filter, Plus } from "lucide-react"
import { TaskCreateDialog } from "@/components/tasks/task-create-dialog"
import { useState } from "react"

export default function TasksPage() {
  const [showCreateTask, setShowCreateTask] = useState(false)

  return (
    <AppLayout>
      <Tabs defaultValue="board" className="flex flex-col h-full">
        {/* Header Section */}
        <div className="border-b border-gray-200/10 bg-gray-950 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-medium text-white">Tasks</h1>
              <p className="text-sm text-gray-400 mt-1">Manage and track your development tasks</p>
            </div>
            <Button
              onClick={() => setShowCreateTask(true)}
              className="bg-[hsl(153,60%,53%)] hover:bg-[hsl(153,60%,48%)] text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              New task
            </Button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search tasks..."
                className="pl-10 bg-gray-900/50 border-gray-200/10 text-white placeholder:text-gray-400 focus:border-gray-200/20"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="bg-gray-900/50 border-gray-200/10 text-gray-300 hover:bg-gray-800/50"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* View Tabs */}
          <TabsList className="grid w-fit grid-cols-2 bg-gray-900/50 border-gray-200/10">
            <TabsTrigger
              value="board"
              className="flex items-center space-x-2 data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Board</span>
            </TabsTrigger>
            <TabsTrigger
              value="list"
              className="flex items-center space-x-2 data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
            >
              <List className="w-4 h-4" />
              <span>List</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Content Area */}
        <TabsContent value="board" className="flex-1 m-0">
          <TaskBoard />
        </TabsContent>

        <TabsContent value="list" className="flex-1 m-0">
          <TaskListView />
        </TabsContent>
      </Tabs>

      <TaskCreateDialog open={showCreateTask} onOpenChange={setShowCreateTask} />
    </AppLayout>
  )
}
