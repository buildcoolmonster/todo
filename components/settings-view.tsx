"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Moon,
  Sun,
  Bell,
  User,
  Palette,
  Clock,
  Mail,
  Smartphone,
  Volume2,
  Download,
  Trash2,
  Shield,
} from "lucide-react"
import { Settings } from "lucide-react" // Import Settings component

export function SettingsView() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sound: true,
    reminders: true,
  })
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    bio: "Productivity enthusiast",
  })
  const [preferences, setPreferences] = useState({
    defaultPriority: "medium" as "low" | "medium" | "high",
    reminderTime: "09:00",
    weekStart: "monday" as "sunday" | "monday",
    autoArchive: true,
  })

  // Check for existing dark mode preference
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark")
    setIsDarkMode(isDark)
  }, [])

  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    document.documentElement.classList.toggle("dark", newMode)
    localStorage.setItem("theme", newMode ? "dark" : "light")
  }

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleProfileChange = (key: keyof typeof profile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }))
  }

  const handlePreferenceChange = (key: keyof typeof preferences, value: any) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Profile Section */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
            <User className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
          </div>
          <div>
            <h2 className="text-xl font-medium">Profile</h2>
            <p className="text-sm text-muted-foreground">Manage your personal information</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => handleProfileChange("name", e.target.value)}
                className="rounded-xl border-0 bg-muted focus:bg-background transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileChange("email", e.target.value)}
                className="rounded-xl border-0 bg-muted focus:bg-background transition-colors"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio" className="text-sm font-medium">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => handleProfileChange("bio", e.target.value)}
              placeholder="Tell us about yourself..."
              className="rounded-xl border-0 bg-muted focus:bg-background transition-colors resize-none"
              rows={3}
            />
          </div>
        </div>
      </Card>

      {/* Appearance Section */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
            <Palette className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
          </div>
          <div>
            <h2 className="text-xl font-medium">Appearance</h2>
            <p className="text-sm text-muted-foreground">Customize your visual experience</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <div>
                <Label className="text-sm font-medium">Dark Mode</Label>
                <p className="text-xs text-muted-foreground">Switch between light and dark themes</p>
              </div>
            </div>
            <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
          </div>
        </div>
      </Card>

      {/* Notifications Section */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
            <Bell className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
          </div>
          <div>
            <h2 className="text-xl font-medium">Notifications</h2>
            <p className="text-sm text-muted-foreground">Control how you receive updates</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5" />
              <div>
                <Label className="text-sm font-medium">Push Notifications</Label>
                <p className="text-xs text-muted-foreground">Receive notifications on your device</p>
              </div>
            </div>
            <Switch checked={notifications.push} onCheckedChange={() => handleNotificationChange("push")} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <div>
                <Label className="text-sm font-medium">Email Notifications</Label>
                <p className="text-xs text-muted-foreground">Get updates via email</p>
              </div>
            </div>
            <Switch checked={notifications.email} onCheckedChange={() => handleNotificationChange("email")} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5" />
              <div>
                <Label className="text-sm font-medium">Sound Alerts</Label>
                <p className="text-xs text-muted-foreground">Play sounds for notifications</p>
              </div>
            </div>
            <Switch checked={notifications.sound} onCheckedChange={() => handleNotificationChange("sound")} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5" />
              <div>
                <Label className="text-sm font-medium">Task Reminders</Label>
                <p className="text-xs text-muted-foreground">Get reminded about upcoming tasks</p>
              </div>
            </div>
            <Switch checked={notifications.reminders} onCheckedChange={() => handleNotificationChange("reminders")} />
          </div>
        </div>
      </Card>

      {/* Preferences Section */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
            <Settings className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
          </div>
          <div>
            <h2 className="text-xl font-medium">Preferences</h2>
            <p className="text-sm text-muted-foreground">Customize your workflow</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Default Priority</Label>
              <Select
                value={preferences.defaultPriority}
                onValueChange={(value: "low" | "medium" | "high") => handlePreferenceChange("defaultPriority", value)}
              >
                <SelectTrigger className="rounded-xl border-0 bg-muted">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-xl">
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Daily Reminder Time</Label>
              <Input
                type="time"
                value={preferences.reminderTime}
                onChange={(e) => handlePreferenceChange("reminderTime", e.target.value)}
                className="rounded-xl border-0 bg-muted focus:bg-background transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Week Starts On</Label>
              <Select
                value={preferences.weekStart}
                onValueChange={(value: "sunday" | "monday") => handlePreferenceChange("weekStart", value)}
              >
                <SelectTrigger className="rounded-xl border-0 bg-muted">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-xl">
                  <SelectItem value="sunday">Sunday</SelectItem>
                  <SelectItem value="monday">Monday</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Auto-archive completed tasks</Label>
                <p className="text-xs text-muted-foreground">After 30 days</p>
              </div>
              <Switch
                checked={preferences.autoArchive}
                onCheckedChange={(checked) => handlePreferenceChange("autoArchive", checked)}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Data & Privacy Section */}
      <Card className="p-6 rounded-2xl shadow-sm border-0 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--electric-blue)", opacity: 0.1 }}>
            <Shield className="w-5 h-5" style={{ color: "var(--electric-blue)" }} />
          </div>
          <div>
            <h2 className="text-xl font-medium">Data & Privacy</h2>
            <p className="text-sm text-muted-foreground">Manage your data and privacy settings</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5" />
              <div>
                <Label className="text-sm font-medium">Export Data</Label>
                <p className="text-xs text-muted-foreground">Download all your tasks and data</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
              Export
            </Button>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-500" />
              <div>
                <Label className="text-sm font-medium text-red-600 dark:text-red-400">Delete Account</Label>
                <p className="text-xs text-muted-foreground">Permanently delete your account and data</p>
              </div>
            </div>
            <Button variant="destructive" size="sm" className="rounded-xl">
              Delete
            </Button>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          className="rounded-2xl h-12 px-8 font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: "var(--electric-blue)",
            color: "var(--electric-blue-foreground)",
          }}
        >
          Save Changes
        </Button>
      </div>
    </div>
  )
}
