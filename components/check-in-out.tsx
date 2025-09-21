"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, MapPin } from "lucide-react"

interface CheckInOutProps {
  isCheckedIn: boolean
  onCheckIn: () => void
  onCheckOut: () => void
  currentTime: Date
  userName: string // Added userName prop
}

export function CheckInOut({ isCheckedIn, onCheckIn, onCheckOut, currentTime, userName }: CheckInOutProps) {
  return (
    <Card className="border-2 border-primary/20">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Quick Actions</CardTitle>
        <CardDescription>Welcome {userName}! Manage your attendance for today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">
            {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
          <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            <MapPin className="h-3 w-3" />
            Office Location
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {!isCheckedIn ? (
            <Button onClick={onCheckIn} size="lg" className="flex-1 h-12 text-lg font-semibold">
              <Clock className="mr-2 h-5 w-5" />
              Check In
            </Button>
          ) : (
            <Button
              onClick={onCheckOut}
              variant="outline"
              size="lg"
              className="flex-1 h-12 text-lg font-semibold border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Clock className="mr-2 h-5 w-5" />
              Check Out
            </Button>
          )}
        </div>

        {isCheckedIn && (
          <div className="text-center p-4 bg-primary/5 rounded-lg">
            <p className="text-sm text-muted-foreground">
              {userName}, you checked in at <span className="font-semibold text-primary">9:00 AM</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Working time: {Math.floor((currentTime.getTime() - new Date().setHours(9, 0, 0, 0)) / (1000 * 60 * 60))}h{" "}
              {Math.floor(((currentTime.getTime() - new Date().setHours(9, 0, 0, 0)) % (1000 * 60 * 60)) / (1000 * 60))}
              m
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
