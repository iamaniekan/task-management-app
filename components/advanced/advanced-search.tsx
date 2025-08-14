"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, X, CalendarIcon, Save, History, Download } from "lucide-react"
import { format } from "date-fns"

interface SearchFilter {
  field: string
  operator: string
  value: string
}

interface SavedSearch {
  id: string
  name: string
  query: string
  filters: SearchFilter[]
  createdAt: string
  resultCount: number
}

const mockSavedSearches: SavedSearch[] = [
  {
    id: "1",
    name: "My High Priority Tasks",
    query: "assignee:me priority:high",
    filters: [
      { field: "assignee", operator: "equals", value: "me" },
      { field: "priority", operator: "equals", value: "high" },
    ],
    createdAt: "2024-12-01",
    resultCount: 12,
  },
  {
    id: "2",
    name: "Overdue Mobile App Tasks",
    query: "project:'Mobile App v2.1' status:overdue",
    filters: [
      { field: "project", operator: "equals", value: "Mobile App v2.1" },
      { field: "status", operator: "equals", value: "overdue" },
    ],
    createdAt: "2024-11-28",
    resultCount: 5,
  },
]

const searchFields = [
  { value: "title", label: "Title" },
  { value: "description", label: "Description" },
  { value: "assignee", label: "Assignee" },
  { value: "project", label: "Project" },
  { value: "status", label: "Status" },
  { value: "priority", label: "Priority" },
  { value: "labels", label: "Labels" },
  { value: "created_date", label: "Created Date" },
  { value: "due_date", label: "Due Date" },
]

const operators = [
  { value: "equals", label: "Equals" },
  { value: "not_equals", label: "Not Equals" },
  { value: "contains", label: "Contains" },
  { value: "not_contains", label: "Does Not Contain" },
  { value: "starts_with", label: "Starts With" },
  { value: "ends_with", label: "Ends With" },
  { value: "greater_than", label: "Greater Than" },
  { value: "less_than", label: "Less Than" },
  { value: "between", label: "Between" },
]

export function AdvancedSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<SearchFilter[]>([])
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(mockSavedSearches)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [searchName, setSearchName] = useState("")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})

  const addFilter = () => {
    setFilters([...filters, { field: "", operator: "equals", value: "" }])
  }

  const updateFilter = (index: number, field: keyof SearchFilter, value: string) => {
    const newFilters = [...filters]
    newFilters[index] = { ...newFilters[index], [field]: value }
    setFilters(newFilters)
  }

  const removeFilter = (index: number) => {
    setFilters(filters.filter((_, i) => i !== index))
  }

  const clearAllFilters = () => {
    setFilters([])
    setSearchQuery("")
    setDateRange({})
  }

  const saveSearch = () => {
    if (searchName.trim()) {
      const newSearch: SavedSearch = {
        id: Date.now().toString(),
        name: searchName,
        query: searchQuery,
        filters,
        createdAt: new Date().toISOString().split("T")[0],
        resultCount: Math.floor(Math.random() * 50) + 1, // Mock result count
      }
      setSavedSearches([...savedSearches, newSearch])
      setSearchName("")
      setSaveDialogOpen(false)
    }
  }

  const loadSavedSearch = (search: SavedSearch) => {
    setSearchQuery(search.query)
    setFilters(search.filters)
  }

  const deleteSavedSearch = (id: string) => {
    setSavedSearches(savedSearches.filter((s) => s.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center">
            <Search className="w-6 h-6 mr-2 text-primary" />
            Advanced Search
          </h1>
          <p className="text-muted-foreground">Find exactly what you're looking for with powerful search filters</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={clearAllFilters}>
            <X className="w-4 h-4 mr-2" />
            Clear All
          </Button>
          <Button onClick={() => setSaveDialogOpen(true)}>
            <Save className="w-4 h-4 mr-2" />
            Save Search
          </Button>
        </div>
      </div>

      {/* Search Interface */}
      <Tabs defaultValue="builder" className="space-y-6">
        <TabsList>
          <TabsTrigger value="builder">Search Builder</TabsTrigger>
          <TabsTrigger value="saved">Saved Searches ({savedSearches.length})</TabsTrigger>
          <TabsTrigger value="history">Search History</TabsTrigger>
        </TabsList>

        <TabsContent value="builder" className="space-y-6">
          {/* Quick Search */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Search</CardTitle>
              <CardDescription>Enter keywords or use advanced query syntax</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search tasks, projects, or use syntax like assignee:me priority:high..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button>Search</Button>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                <p>
                  Examples: <code>assignee:john priority:high</code>, <code>project:"Mobile App" status:completed</code>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Filters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Advanced Filters</CardTitle>
                  <CardDescription>Build complex search queries with multiple conditions</CardDescription>
                </div>
                <Button variant="outline" onClick={addFilter}>
                  <Filter className="w-4 h-4 mr-2" />
                  Add Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {filters.map((filter, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg">
                  <Select value={filter.field} onValueChange={(value) => updateFilter(index, "field", value)}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Field" />
                    </SelectTrigger>
                    <SelectContent>
                      {searchFields.map((field) => (
                        <SelectItem key={field.value} value={field.value}>
                          {field.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filter.operator} onValueChange={(value) => updateFilter(index, "operator", value)}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Operator" />
                    </SelectTrigger>
                    <SelectContent>
                      {operators.map((op) => (
                        <SelectItem key={op.value} value={op.value}>
                          {op.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    placeholder="Value"
                    value={filter.value}
                    onChange={(e) => updateFilter(index, "value", e.target.value)}
                    className="flex-1"
                  />

                  <Button variant="outline" size="sm" onClick={() => removeFilter(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}

              {filters.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No filters added yet. Click "Add Filter" to get started.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Date Range Filter */}
          <Card>
            <CardHeader>
              <CardTitle>Date Range</CardTitle>
              <CardDescription>Filter by creation date, due date, or completion date</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div>
                  <Label>From Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-40 justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? format(dateRange.from, "PPP") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.from}
                        onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>To Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-40 justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.to ? format(dateRange.to, "PPP") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.to}
                        onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results Preview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Search Results</CardTitle>
                  <CardDescription>Preview of matching items</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Results
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Enter search criteria to see results</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedSearches.map((search) => (
              <Card key={search.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{search.name}</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => deleteSavedSearch(search.id)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <CardDescription>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{search.query}</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Results:</span>
                      <Badge variant="outline">{search.resultCount} items</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Created:</span>
                      <span>{new Date(search.createdAt).toLocaleDateString()}</span>
                    </div>
                    <Button className="w-full" onClick={() => loadSavedSearch(search)}>
                      Load Search
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="w-5 h-5 mr-2" />
                Search History
              </CardTitle>
              <CardDescription>Your recent search queries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { query: "assignee:me status:in-progress", timestamp: "2 hours ago", results: 8 },
                  { query: "project:'Mobile App v2.1' priority:high", timestamp: "1 day ago", results: 12 },
                  { query: "due_date:today", timestamp: "2 days ago", results: 5 },
                  { query: "labels:bug status:open", timestamp: "3 days ago", results: 15 },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="space-y-1">
                      <code className="text-sm bg-muted px-2 py-1 rounded">{item.query}</code>
                      <p className="text-xs text-muted-foreground">
                        {item.timestamp} • {item.results} results
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Run Again
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Search Dialog */}
      {saveDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>
              <CardTitle>Save Search</CardTitle>
              <CardDescription>Give your search a name to save it for later</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Search Name</Label>
                <Input
                  placeholder="Enter search name..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                />
              </div>
              <div>
                <Label>Query Preview</Label>
                <code className="block text-xs bg-muted p-2 rounded">{searchQuery || "No query entered"}</code>
              </div>
            </CardContent>
            <div className="flex justify-end space-x-2 p-6 pt-0">
              <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveSearch}>Save Search</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
