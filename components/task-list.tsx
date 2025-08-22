"use client"

import type { Task } from "@/app/page"
import { TaskItem } from "./task-item"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, AlertTriangle, CheckCircle2 } from "lucide-react"

interface TaskListProps {
  tasks: Task[]
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
}

export function TaskList({ tasks, onToggleTask, onDeleteTask }: TaskListProps) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const overdueTasks = tasks.filter((task) => {
    if (task.completed || !task.dueDate) return false
    return new Date(task.dueDate) < today
  })

  const todayTasks = tasks.filter((task) => {
    if (task.completed) return false
    if (!task.dueDate) return true // Tasks without due date show in today
    const dueDate = new Date(task.dueDate)
    return dueDate.toDateString() === today.toDateString()
  })

  const upcomingTasks = tasks.filter((task) => {
    if (task.completed || !task.dueDate) return false
    const dueDate = new Date(task.dueDate)
    return dueDate > today
  })

  const completedTasks = tasks.filter((task) => task.completed)

  if (tasks.length === 0) {
    return (
      <Card className="p-12 text-center rounded-2xl shadow-sm border-0 bg-card">
        <div className="text-muted-foreground">
          <div className="text-4xl mb-4">📝</div>
          <h3 className="text-lg font-medium mb-2">No tasks yet</h3>
          <p className="text-sm">Add your first task to get started with TaskFlow</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {/* Overdue Tasks */}
      {overdueTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-medium text-red-600 dark:text-red-400">Overdue</h2>
            <Badge variant="destructive" className="rounded-lg">
              {overdueTasks.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {overdueTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
            ))}
          </div>
        </div>
      )}

      {/* Today's Tasks */}
      {todayTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
            <h2 className="text-xl font-medium text-foreground">Today</h2>
            <Badge className="rounded-lg text-white" style={{ backgroundColor: "var(--electric-blue)" }}>
              {todayTasks.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {todayTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Tasks */}
      {upcomingTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-xl font-medium text-foreground">Upcoming</h2>
            <Badge variant="outline" className="rounded-lg">
              {upcomingTasks.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <h2 className="text-xl font-medium text-foreground">Completed</h2>
            <Badge variant="outline" className="rounded-lg">
              {completedTasks.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
