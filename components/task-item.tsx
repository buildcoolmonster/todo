"use client"

import type { Task } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Trash2, Calendar, Repeat } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const priorityColors = {
    low: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
    medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    high: "text-white",
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(date)
  }

  const getRecurringText = (recurring: Task["recurring"]) => {
    if (!recurring) return ""
    const { type, interval } = recurring
    if (interval === 1) {
      return `Every ${type.slice(0, -2)}` // Remove 'ly' from daily/weekly/monthly
    }
    return `Every ${interval} ${type === "daily" ? "days" : type === "weekly" ? "weeks" : "months"}`
  }

  return (
    <Card className="p-4 rounded-2xl shadow-sm border-0 bg-card transition-all duration-200 hover:shadow-md group">
      <div className="flex items-start gap-4">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-1 data-[state=checked]:bg-[var(--electric-blue)] data-[state=checked]:border-[var(--electric-blue)]"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3
                className={cn(
                  "font-medium text-foreground transition-all duration-200",
                  task.completed && "line-through text-muted-foreground",
                )}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className={cn("text-sm text-muted-foreground mt-1", task.completed && "line-through")}>
                  {task.description}
                </p>
              )}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-destructive/10 hover:text-destructive rounded-xl"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Badge
              className={cn(
                "text-xs font-medium rounded-lg",
                priorityColors[task.priority],
                task.priority === "high" && "bg-[var(--electric-blue)]",
              )}
            >
              {task.priority}
            </Badge>

            {task.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {formatDate(task.dueDate)}
              </div>
            )}

            {task.recurring && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Repeat className="w-3 h-3" />
                {getRecurringText(task.recurring)}
              </div>
            )}

            {task.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs rounded-lg">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
