"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="p-6 max-w-4xl">
        <h1 className="text-2xl font-medium text-white mb-8">Organization Settings</h1>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="bg-transparent border-b border-gray-800 rounded-none h-auto p-0 mb-8">
            <TabsTrigger
              value="general"
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#3ecf8e] data-[state=active]:bg-transparent rounded-none px-4 py-3 text-gray-400 data-[state=active]:text-white"
            >
              General
            </TabsTrigger>
            <TabsTrigger
              value="workflow"
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#3ecf8e] data-[state=active]:bg-transparent rounded-none px-4 py-3 text-gray-400 data-[state=active]:text-white"
            >
              Workflow
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#3ecf8e] data-[state=active]:bg-transparent rounded-none px-4 py-3 text-gray-400 data-[state=active]:text-white"
            >
              Notifications
            </TabsTrigger>

            <TabsTrigger
              value="security"
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#3ecf8e] data-[state=active]:bg-transparent rounded-none px-4 py-3 text-gray-400 data-[state=active]:text-white"
            >
              Security
            </TabsTrigger>
            <TabsTrigger
              value="billing"
              className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#3ecf8e] data-[state=active]:bg-transparent rounded-none px-4 py-3 text-gray-400 data-[state=active]:text-white"
            >
              Billing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-8">
            <div>
              <h2 className="text-xl font-medium text-white mb-6">Organization Details</h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="orgName" className="text-sm font-medium text-gray-300 mb-2 block">
                    Organization name
                  </Label>
                  <Input
                    id="orgName"
                    defaultValue="TechFlow Solutions"
                    className="bg-gray-900 border-gray-700 text-white focus:border-gray-600 max-w-md"
                  />
                </div>
                <div>
                  <Label htmlFor="orgSlug" className="text-sm font-medium text-gray-300 mb-2 block">
                    Organization slug
                  </Label>
                  <Input
                    id="orgSlug"
                    defaultValue="techflow-solutions"
                    className="bg-gray-900 border-gray-700 text-white focus:border-gray-600 max-w-md"
                  />
                </div>
                <div>
                  <Label htmlFor="timezone" className="text-sm font-medium text-gray-300 mb-2 block">
                    Default timezone
                  </Label>
                  <Select defaultValue="utc">
                    <SelectTrigger className="bg-gray-900 border-gray-700 text-white max-w-md">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc">UTC</SelectItem>
                      <SelectItem value="est">Eastern Time</SelectItem>
                      <SelectItem value="pst">Pacific Time</SelectItem>
                      <SelectItem value="cet">Central European Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    Cancel
                  </Button>
                  <Button className="bg-[#3ecf8e] hover:bg-[#3ecf8e]/90 text-black">Save</Button>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-6">Task Management Preferences</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-white mb-4">Default Task View</h3>
                  <RadioGroup defaultValue="kanban" className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <RadioGroupItem value="kanban" id="kanban" className="mt-1" />
                      <div className="space-y-1">
                        <Label htmlFor="kanban" className="text-sm font-medium text-white">
                          Kanban Board
                        </Label>
                        <p className="text-sm text-gray-400">Visual board with columns for different task statuses</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <RadioGroupItem value="list" id="list" className="mt-1" />
                      <div className="space-y-1">
                        <Label htmlFor="list" className="text-sm font-medium text-white">
                          List View
                        </Label>
                        <p className="text-sm text-gray-400">Traditional list format with sortable columns</p>
                      </div>
                    </div>

                  </RadioGroup>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800">
                    Cancel
                  </Button>
                  <Button className="bg-[#3ecf8e] hover:bg-[#3ecf8e]/90 text-black">Save</Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="workflow" className="space-y-8">
            <div>
              <h2 className="text-xl font-medium text-white mb-6">Workflow Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-white">Auto-assign tasks</Label>
                    <p className="text-sm text-gray-400">Automatically assign tasks based on workload</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-white">Sprint planning</Label>
                    <p className="text-sm text-gray-400">Enable sprint-based project management</p>
                  </div>
                  <Switch defaultChecked />
                </div>

              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-8">
            <div>
              <h2 className="text-xl font-medium text-white mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-white">Task assignments</Label>
                    <p className="text-sm text-gray-400">Get notified when tasks are assigned to you</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-white">Due date reminders</Label>
                    <p className="text-sm text-gray-400">Receive reminders before task due dates</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium text-white">Project updates</Label>
                    <p className="text-sm text-gray-400">Get notified about project milestone changes</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </TabsContent>



          <TabsContent value="security">
            <div className="text-gray-400">Security settings coming soon...</div>
          </TabsContent>

          <TabsContent value="billing">
            <div className="text-gray-400">Billing settings coming soon...</div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
