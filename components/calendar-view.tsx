"use client"

import { useState, useMemo } from "react"
import type { Task } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react"
import { TaskItem } from "./task-item"
import { cn } from "@/lib/utils"

interface CalendarViewProps {
  tasks: Task[]
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
}

export function CalendarView({ tasks, onToggleTask, onDeleteTask }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const { calendarDays, monthName, year } = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    const current = new Date(startDate)

    for (let i = 0; i < 42; i++) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }

    return {
      calendarDays: days,
      monthName: firstDay.toLocaleDateString("en-US", { month: "long" }),
      year: year,
    }
  }, [currentDate])

  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false
      const taskDate = new Date(task.dueDate)
      return (
        taskDate.getDate() === date.getDate() &&
        taskDate.getMonth() === date.getMonth() &&
        taskDate.getFullYear() === date.getFullYear()
      )
    })
  }

  const selectedDateTasks = selectedDate ? getTasksForDate(selectedDate) : []

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + (direction === "next" ? 1 : -1))
      return newDate
    })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth()
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar Grid */}
      <Card className="lg:col-span-2 p-6 rounded-2xl shadow-sm border-0 bg-card">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-medium">
            {monthName} {year}
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth("prev")}
              className="rounded-xl bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth("next")}
              className="rounded-xl bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => {
            const dayTasks = getTasksForDate(date)
            const completedTasks = dayTasks.filter((task) => task.completed)
            const pendingTasks = dayTasks.filter((task) => !task.completed)
            const isSelected = selectedDate?.toDateString() === date.toDateString()

            return (
              <button
                key={index}
                onClick={() => setSelectedDate(date)}
                className={cn(
                  "p-2 min-h-[60px] rounded-xl transition-all duration-200 hover:bg-muted/50 flex flex-col items-center justify-start gap-1",
                  isSelected && "ring-2 ring-[var(--electric-blue)] bg-[var(--electric-blue)]/10",
                  isToday(date) && !isSelected && "bg-[var(--electric-blue)]/5 font-medium",
                  !isCurrentMonth(date) && "text-muted-foreground opacity-50",
                )}
              >
                <span className="text-sm">{date.getDate()}</span>
                {dayTasks.length > 0 && (
                  <div className="flex gap-1">
                    {pendingTasks.length > 0 && (
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--electric-blue)" }} />
                    )}
                    {completedTasks.length > 0 && <div className="w-2 h-2 rounded-full bg-green-500" />}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {/* Selected Date Tasks */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="mb-4">
          <h3 className="text-lg font-medium">
            {selectedDate
              ? selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })
              : "Select a date"}
          </h3>
          {selectedDate && (
            <p className="text-sm text-muted-foreground">
              {selectedDateTasks.length} task{selectedDateTasks.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {selectedDate ? (
          selectedDateTasks.length > 0 ? (
            <div className="space-y-3">
              {selectedDateTasks.map((task) => (
                <div key={task.id} className="scale-95 origin-left">
                  <TaskItem task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <CalendarDays className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No tasks scheduled for this date</p>
            </div>
          )
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <CalendarDays className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Click on a date to view tasks</p>
          </div>
        )}

        {/* Quick Stats for Selected Date */}
        {selectedDate && selectedDateTasks.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="rounded-lg">
                  {selectedDateTasks.filter((task) => task.completed).length} completed
                </Badge>
                <Badge variant="outline" className="rounded-lg">
                  {selectedDateTasks.filter((task) => !task.completed).length} pending
                </Badge>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
