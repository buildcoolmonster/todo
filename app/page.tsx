"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { TaskList } from "@/components/task-list"
import { AddTaskModal } from "@/components/add-task-modal"
import { DashboardStats } from "@/components/dashboard-stats"
import { CalendarView } from "@/components/calendar-view"
import { SettingsView } from "@/components/settings-view"
import { SearchAndFilter } from "@/components/search-and-filter"
import { Plus, LayoutDashboard, Calendar, Settings, List, User } from "lucide-react"

export interface Task {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high"
  completed: boolean
  dueDate?: Date
  tags: string[]
  createdAt: Date
  recurring?: {
    type: "daily" | "weekly" | "monthly"
    interval: number
    endDate?: Date
  }
}

export interface TaskFilters {
  search: string
  priority: "all" | "low" | "medium" | "high"
  tags: string[]
  dateRange: "all" | "today" | "week" | "month" | "overdue"
  completed: "all" | "completed" | "pending"
}

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("home")
  const [filters, setFilters] = useState<TaskFilters>({
    search: "",
    priority: "all",
    tags: [],
    dateRange: "all",
    completed: "all",
  })

  const addTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    setTasks((prev) => [...prev, newTask])

    // Handle recurring tasks
    if (taskData.recurring) {
      scheduleRecurringTask(newTask)
    }
  }

  const scheduleRecurringTask = (task: Task) => {
    if (!task.recurring || !task.dueDate) return

    const { type, interval } = task.recurring
    const nextDueDate = new Date(task.dueDate)

    switch (type) {
      case "daily":
        nextDueDate.setDate(nextDueDate.getDate() + interval)
        break
      case "weekly":
        nextDueDate.setDate(nextDueDate.getDate() + interval * 7)
        break
      case "monthly":
        nextDueDate.setMonth(nextDueDate.getMonth() + interval)
        break
    }

    // Create next recurring task
    const nextTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      completed: false,
      dueDate: nextDueDate,
      createdAt: new Date(),
    }

    // Schedule the next task (in a real app, this would be handled by a background service)
    setTimeout(() => {
      setTasks((prev) => [...prev, nextTask])
    }, 1000)
  }

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const updatedTask = { ...task, completed: !task.completed }
          // If completing a recurring task, schedule the next one
          if (updatedTask.completed && updatedTask.recurring) {
            scheduleRecurringTask(updatedTask)
          }
          return updatedTask
        }
        return task
      }),
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  // Filter tasks based on current filters
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch =
          task.title.toLowerCase().includes(searchLower) ||
          task.description?.toLowerCase().includes(searchLower) ||
          task.tags.some((tag) => tag.toLowerCase().includes(searchLower))
        if (!matchesSearch) return false
      }

      // Priority filter
      if (filters.priority !== "all" && task.priority !== filters.priority) {
        return false
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some((filterTag) => task.tags.includes(filterTag))
        if (!hasMatchingTag) return false
      }

      // Completed filter
      if (filters.completed === "completed" && !task.completed) return false
      if (filters.completed === "pending" && task.completed) return false

      // Date range filter
      if (filters.dateRange !== "all" && task.dueDate) {
        const now = new Date()
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const taskDate = new Date(task.dueDate)

        switch (filters.dateRange) {
          case "today":
            if (taskDate.toDateString() !== today.toDateString()) return false
            break
          case "week":
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
            if (taskDate < today || taskDate > weekFromNow) return false
            break
          case "month":
            const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())
            if (taskDate < today || taskDate > monthFromNow) return false
            break
          case "overdue":
            if (taskDate >= today || task.completed) return false
            break
        }
      }

      return true
    })
  }, [tasks, filters])

  const analytics = useMemo(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    const todayTasks = tasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return taskDate >= today
    })

    const weekTasks = tasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return taskDate >= thisWeek
    })

    const overdueTasks = tasks.filter((task) => {
      if (!task.dueDate || task.completed) return false
      return new Date(task.dueDate) < today
    })

    const upcomingTasks = tasks.filter((task) => {
      if (!task.dueDate || task.completed) return false
      const dueDate = new Date(task.dueDate)
      const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
      return dueDate >= today && dueDate <= threeDaysFromNow
    })

    const highPriorityTasks = tasks.filter((task) => task.priority === "high" && !task.completed)

    return {
      total: tasks.length,
      completed: tasks.filter((task) => task.completed).length,
      todayCreated: todayTasks.length,
      todayCompleted: todayTasks.filter((task) => task.completed).length,
      weekCompleted: weekTasks.filter((task) => task.completed).length,
      overdue: overdueTasks.length,
      upcoming: upcomingTasks.length,
      highPriority: highPriorityTasks.length,
      completionRate: tasks.length > 0 ? (tasks.filter((task) => task.completed).length / tasks.length) * 100 : 0,
    }
  }, [tasks])

  // Get all unique tags for filter options
  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    tasks.forEach((task) => task.tags.forEach((tag) => tagSet.add(tag)))
    return Array.from(tagSet)
  }, [tasks])

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Desktop/Tablet Sidebar Navigation */}
        <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r border-border">
          <div className="flex flex-col flex-1 min-h-0">
            {/* Header */}
            <div className="flex items-center h-16 px-6 border-b border-border">
              <h1 className="text-xl font-medium text-foreground">TaskFlow</h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
              <button
                onClick={() => setActiveTab("home")}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === "home"
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  activeTab === "home"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <LayoutDashboard className="w-5 h-5 mr-3" />
                Home
              </button>

              <button
                onClick={() => setActiveTab("tasks")}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === "tasks"
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  activeTab === "tasks"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <List className="w-5 h-5 mr-3" />
                Tasks
              </button>

              <button
                onClick={() => setActiveTab("calendar")}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === "calendar"
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  activeTab === "calendar"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <Calendar className="w-5 h-5 mr-3" />
                Calendar
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === "settings"
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  activeTab === "settings"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <Settings className="w-5 h-5 mr-3" />
                Settings
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-200 ${
                  activeTab === "profile"
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                style={
                  activeTab === "profile"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <User className="w-5 h-5 mr-3" />
                Profile
              </button>
            </nav>

            {/* Add Task Button */}
            <div className="p-4">
              <Button
                onClick={() => setIsAddModalOpen(true)}
                className="w-full rounded-2xl h-12 font-medium transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "var(--electric-blue)",
                  color: "var(--electric-blue-foreground)",
                }}
              >
                <Plus className="w-5 h-5 mr-2" />
                Add New Task
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col flex-1 md:pl-64">
          <div className="flex-1 overflow-auto">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
              {/* Mobile Header */}
              <div className="mb-6 md:hidden">
                <h1 className="text-2xl font-medium text-foreground mb-1">TaskFlow</h1>
                <p className="text-sm text-muted-foreground">Your premium task management experience</p>
              </div>

              {/* Search and Filter - only show on tasks tab or home */}
              {(activeTab === "tasks" || activeTab === "home") && (
                <div className="mb-6">
                  <SearchAndFilter filters={filters} onFiltersChange={setFilters} availableTags={allTags} />
                </div>
              )}

              {/* Content based on active tab */}
              {activeTab === "home" && (
                <div className="space-y-6">
                  <DashboardStats analytics={analytics} />
                  <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
                </div>
              )}

              {activeTab === "tasks" && (
                <div className="space-y-6">
                  <TaskList tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
                </div>
              )}

              {activeTab === "calendar" && (
                <div className="space-y-6">
                  <CalendarView tasks={filteredTasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  <SettingsView />
                </div>
              )}

              {activeTab === "profile" && (
                <div className="space-y-6">
                  <SettingsView />
                </div>
              )}
            </div>
          </div>

          {/* Mobile Bottom Navigation */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border">
            <div className="flex items-center justify-around py-2">
              <button
                onClick={() => setActiveTab("home")}
                className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                  activeTab === "home" ? "text-white" : "text-muted-foreground"
                }`}
                style={
                  activeTab === "home"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <LayoutDashboard className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Home</span>
              </button>

              <button
                onClick={() => setActiveTab("tasks")}
                className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                  activeTab === "tasks" ? "text-white" : "text-muted-foreground"
                }`}
                style={
                  activeTab === "tasks"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <List className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Tasks</span>
              </button>

              <button
                onClick={() => setActiveTab("calendar")}
                className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                  activeTab === "calendar" ? "text-white" : "text-muted-foreground"
                }`}
                style={
                  activeTab === "calendar"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <Calendar className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Calendar</span>
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                  activeTab === "settings" ? "text-white" : "text-muted-foreground"
                }`}
                style={
                  activeTab === "settings"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <Settings className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Settings</span>
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-200 ${
                  activeTab === "profile" ? "text-white" : "text-muted-foreground"
                }`}
                style={
                  activeTab === "profile"
                    ? {
                        backgroundColor: "var(--electric-blue)",
                        color: "var(--electric-blue-foreground)",
                      }
                    : {}
                }
              >
                <User className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Add Task Button */}
      <div className="md:hidden fixed bottom-20 right-4">
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="w-14 h-14 rounded-full shadow-lg transition-all duration-200 hover:scale-110 active:scale-95"
          style={{
            backgroundColor: "var(--electric-blue)",
            color: "var(--electric-blue-foreground)",
          }}
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddTask={addTask} />
    </div>
  )
}
