"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, Users, TrendingUp, CheckCircle, XCircle, User } from "lucide-react"
import { AttendanceChart } from "@/components/attendance-chart"
import { AttendanceHistory } from "@/components/attendance-history"
import { CheckInOut } from "@/components/check-in-out"
import { MonthlySeating } from "@/components/monthly-seating"
import { useToast } from "@/hooks/use-toast"

// Mock data for demonstration
const mockAttendanceData = [
  { date: "2024-01-22", status: "present", checkIn: "09:00", checkOut: "17:30", name: "Apson" },
  { date: "2024-01-21", status: "present", checkIn: "08:45", checkOut: "17:15", name: "Apson" },
  { date: "2024-01-20", status: "late", checkIn: "09:30", checkOut: "17:45", name: "Apson" },
  { date: "2024-01-19", status: "present", checkIn: "08:50", checkOut: "17:20", name: "Apson" },
  { date: "2024-01-18", status: "absent", checkIn: null, checkOut: null, name: "Apson" },
  { date: "2024-01-17", status: "present", checkIn: "09:05", checkOut: "17:35", name: "Apson" },
  { date: "2024-01-16", status: "late", checkIn: "09:25", checkOut: "17:40", name: "Apson" },
  { date: "2024-01-15", status: "present", checkIn: "08:55", checkOut: "17:25", name: "Apson" },
  { date: "2024-01-14", status: "present", checkIn: "09:00", checkOut: "17:30", name: "Apson" },
  { date: "2024-01-13", status: "absent", checkIn: null, checkOut: null, name: "Apson" },
  { date: "2024-01-12", status: "present", checkIn: "08:45", checkOut: "17:15", name: "Apson" },
  { date: "2024-01-11", status: "present", checkIn: "09:10", checkOut: "17:45", name: "Apson" },
]

const weeklyStats = [
  { day: "Mon", hours: 8.5 },
  { day: "Tue", hours: 8.25 },
  { day: "Wed", hours: 8.75 },
  { day: "Thu", hours: 8.5 },
  { day: "Fri", hours: 0 },
  { day: "Sat", hours: 0 },
  { day: "Sun", hours: 0 },
]

const currentUser = {
  name: "Apson",
  employeeId: "EMP001",
  registrarNumber: "REG-2024-001",
  department: "Engineering",
  position: "Software Developer",
}

export default function AttendancePage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleCheckIn = () => {
    setIsCheckedIn(true)
    toast({
      title: "Checked In Successfully",
      description: `Welcome ${currentUser.name}! You checked in at ${currentTime.toLocaleTimeString()}`,
    })
  }

  const handleCheckOut = () => {
    setIsCheckedIn(false)
    toast({
      title: "Checked Out Successfully",
      description: `See you tomorrow ${currentUser.name}! You checked out at ${currentTime.toLocaleTimeString()}`,
    })
  }

  const presentDays = mockAttendanceData.filter((day) => day.status === "present").length
  const totalDays = mockAttendanceData.length
  const attendanceRate = Math.round((presentDays / totalDays) * 100)

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Attendance Dashboard</h1>
            <p className="text-muted-foreground">Track your daily attendance and view analytics</p>
          </div>
          <div className="flex items-center gap-4">
            {/* User Profile Section */}
            <Card className="p-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {currentUser.employeeId} • {currentUser.registrarNumber}
                  </p>
                  <p className="text-xs text-muted-foreground">{currentUser.department}</p>
                </div>
              </div>
            </Card>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {currentTime.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">
                {presentDays} of {totalDays} days present
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34h</div>
              <p className="text-xs text-muted-foreground">Total hours worked</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              {isCheckedIn ? (
                <CheckCircle className="h-4 w-4 text-primary" />
              ) : (
                <XCircle className="h-4 w-4 text-muted-foreground" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isCheckedIn ? (
                  <Badge variant="default" className="bg-primary">
                    Checked In
                  </Badge>
                ) : (
                  <Badge variant="secondary">Checked Out</Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">Current status</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Team</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12/15</div>
              <p className="text-xs text-muted-foreground">Members present today</p>
            </CardContent>
          </Card>
        </div>

        {/* Check In/Out Section */}
        <CheckInOut
          isCheckedIn={isCheckedIn}
          onCheckIn={handleCheckIn}
          onCheckOut={handleCheckOut}
          currentTime={currentTime}
          userName={currentUser.name}
        />

        {/* Charts and History */}
        <div className="grid gap-6 lg:grid-cols-2">
          <AttendanceChart data={weeklyStats} />
          <AttendanceHistory data={mockAttendanceData} />
        </div>

        {/* Monthly Seating Section */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-balance mb-2">Monthly Seating Assignment</h2>
            <p className="text-muted-foreground">View your assigned seat and nearby colleagues for this month</p>
          </div>
          <MonthlySeating />
        </div>
      </div>
    </div>
  )
}
