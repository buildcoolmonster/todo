"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Calendar, AlertTriangle, Target, CheckCircle2, Clock } from "lucide-react"

interface Analytics {
  total: number
  completed: number
  todayCreated: number
  todayCompleted: number
  weekCompleted: number
  overdue: number
  upcoming: number
  highPriority: number
  completionRate: number
}

interface DashboardStatsProps {
  analytics: Analytics
}

export function DashboardStats({ analytics }: DashboardStatsProps) {
  const getStreakMessage = () => {
    if (analytics.todayCompleted > 0) {
      return `${analytics.todayCompleted} completed today`
    }
    if (analytics.weekCompleted > 0) {
      return `${analytics.weekCompleted} completed this week`
    }
    return "Start your productivity streak"
  }

  const getMotivationalMessage = () => {
    if (analytics.completionRate >= 80) return "Excellent productivity!"
    if (analytics.completionRate >= 60) return "Great progress!"
    if (analytics.completionRate >= 40) return "Keep it up!"
    return "You've got this!"
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {/* Main Progress Card */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-medium">Overall Progress</h2>
            <p className="text-sm text-muted-foreground">{getMotivationalMessage()}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-medium" style={{ color: "var(--electric-blue)" }}>
              {Math.round(analytics.completionRate)}%
            </div>
            <p className="text-xs text-muted-foreground">completion rate</p>
          </div>
        </div>

        <Progress
          value={analytics.completionRate}
          className="h-3 mb-4"
          style={{
            backgroundColor: "var(--muted)",
          }}
        />

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {analytics.completed} of {analytics.total} tasks completed
          </span>
          <div className="flex items-center gap-1 text-muted-foreground">
            <TrendingUp className="w-4 h-4" />
            {getStreakMessage()}
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="space-y-4">
        {/* Today's Focus */}
        <Card className="p-4 rounded-2xl shadow-sm border-0 bg-card">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
              <Target className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
            </div>
            <div>
              <p className="text-sm font-medium">Today's Focus</p>
              <p className="text-xs text-muted-foreground">
                {analytics.todayCreated} created, {analytics.todayCompleted} done
              </p>
            </div>
          </div>
        </Card>

        {/* High Priority */}
        {analytics.highPriority > 0 && (
          <Card className="p-4 rounded-2xl shadow-sm border-0 bg-card">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-red-100 dark:bg-red-900/30">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-medium">High Priority</p>
                <p className="text-xs text-muted-foreground">{analytics.highPriority} urgent tasks</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Upcoming & Overdue */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <h3 className="text-lg font-medium mb-4">Schedule Overview</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Upcoming (3 days)</span>
            </div>
            <Badge variant="outline" className="rounded-lg">
              {analytics.upcoming}
            </Badge>
          </div>

          {analytics.overdue > 0 && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-500" />
                <span className="text-sm text-red-600 dark:text-red-400">Overdue</span>
              </div>
              <Badge variant="destructive" className="rounded-lg">
                {analytics.overdue}
              </Badge>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span className="text-sm">This week</span>
            </div>
            <Badge className="rounded-lg text-white" style={{ backgroundColor: "var(--electric-blue)" }}>
              {analytics.weekCompleted}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Productivity Insights */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card lg:col-span-2">
        <h3 className="text-lg font-medium mb-4">Productivity Insights</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-medium" style={{ color: "var(--electric-blue)" }}>
              {analytics.total}
            </div>
            <p className="text-xs text-muted-foreground">Total Tasks</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium text-green-600 dark:text-green-400">{analytics.completed}</div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium text-yellow-600 dark:text-yellow-400">
              {analytics.total - analytics.completed}
            </div>
            <p className="text-xs text-muted-foreground">Remaining</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium" style={{ color: "var(--electric-blue)" }}>
              {analytics.weekCompleted}
            </div>
            <p className="text-xs text-muted-foreground">Week Total</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
