"use client"

import { useState } from "react"
import type { TaskFilters } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, X, Save, Star, Calendar, CheckCircle2 } from "lucide-react"

interface SearchAndFilterProps {
  filters: TaskFilters
  onFiltersChange: (filters: TaskFilters) => void
  availableTags: string[]
}

export function SearchAndFilter({ filters, onFiltersChange, availableTags }: SearchAndFilterProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [savedFilters, setSavedFilters] = useState<{ name: string; filters: TaskFilters }[]>([])

  const updateFilter = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      search: "",
      priority: "all",
      tags: [],
      dateRange: "all",
      completed: "all",
    })
  }

  const saveCurrentFilter = () => {
    const name = `Filter ${savedFilters.length + 1}`
    setSavedFilters((prev) => [...prev, { name, filters }])
  }

  const loadSavedFilter = (savedFilter: { name: string; filters: TaskFilters }) => {
    onFiltersChange(savedFilter.filters)
    setIsFilterOpen(false)
  }

  const hasActiveFilters =
    filters.search ||
    filters.priority !== "all" ||
    filters.tags.length > 0 ||
    filters.dateRange !== "all" ||
    filters.completed !== "all"

  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag) ? filters.tags.filter((t) => t !== tag) : [...filters.tags, tag]
    updateFilter("tags", newTags)
  }

  const removeTag = (tag: string) => {
    updateFilter(
      "tags",
      filters.tags.filter((t) => t !== tag),
    )
  }

  return (
    <Card className="p-4 rounded-2xl shadow-sm border-0 bg-card mb-6">
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks, descriptions, or tags..."
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="pl-10 rounded-xl border-0 bg-muted focus:bg-background transition-colors"
          />
        </div>

        {/* Filter Button */}
        <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={`rounded-xl bg-transparent ${hasActiveFilters ? "border-[var(--electric-blue)] text-[var(--electric-blue)]" : ""}`}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <Badge
                  className="ml-2 h-5 w-5 p-0 text-xs rounded-full"
                  style={{ backgroundColor: "var(--electric-blue)" }}
                >
                  !
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 rounded-2xl border-0 shadow-xl" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Filters</h3>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={saveCurrentFilter} className="rounded-xl">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearAllFilters} className="rounded-xl">
                    Clear All
                  </Button>
                </div>
              </div>

              {/* Priority Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Priority</label>
                <Select value={filters.priority} onValueChange={(value: any) => updateFilter("priority", value)}>
                  <SelectTrigger className="rounded-xl border-0 bg-muted">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-0 shadow-xl">
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Date Range Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Select value={filters.dateRange} onValueChange={(value: any) => updateFilter("dateRange", value)}>
                  <SelectTrigger className="rounded-xl border-0 bg-muted">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-0 shadow-xl">
                    <SelectItem value="all">All Dates</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Completion Status Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={filters.completed} onValueChange={(value: any) => updateFilter("completed", value)}>
                  <SelectTrigger className="rounded-xl border-0 bg-muted">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-0 shadow-xl">
                    <SelectItem value="all">All Tasks</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tags Filter */}
              {availableTags.length > 0 && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags</label>
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {availableTags.map((tag) => (
                      <div key={tag} className="flex items-center space-x-2">
                        <Checkbox
                          id={tag}
                          checked={filters.tags.includes(tag)}
                          onCheckedChange={() => toggleTag(tag)}
                        />
                        <label htmlFor={tag} className="text-sm">
                          {tag}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Saved Filters */}
              {savedFilters.length > 0 && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Saved Filters</label>
                  <div className="space-y-1">
                    {savedFilters.map((savedFilter, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        onClick={() => loadSavedFilter(savedFilter)}
                        className="w-full justify-start rounded-xl"
                      >
                        {savedFilter.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Active Filter Tags */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          <div className="flex items-center gap-2 flex-wrap">
            {filters.search && (
              <Badge variant="secondary" className="rounded-lg">
                <Search className="w-3 h-3 mr-1" />"{filters.search}"
                <button onClick={() => updateFilter("search", "")} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filters.priority !== "all" && (
              <Badge variant="secondary" className="rounded-lg">
                <Star className="w-3 h-3 mr-1" />
                {filters.priority}
                <button onClick={() => updateFilter("priority", "all")} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filters.dateRange !== "all" && (
              <Badge variant="secondary" className="rounded-lg">
                <Calendar className="w-3 h-3 mr-1" />
                {filters.dateRange}
                <button onClick={() => updateFilter("dateRange", "all")} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filters.completed !== "all" && (
              <Badge variant="secondary" className="rounded-lg">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                {filters.completed}
                <button onClick={() => updateFilter("completed", "all")} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filters.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="rounded-lg">
                #{tag}
                <button onClick={() => removeTag(tag)} className="ml-1 hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
