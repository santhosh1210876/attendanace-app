"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react"

// Mock seating data for the current month
const monthlySeatingData = {
  currentMonth: "September 2025",
  assignedSeat: {
    seatNumber: "A-15",
   section: "MCA",
    nearWindow: true,
    amenities: ["Power Outlet", "Monitor Mount", "Ergonomic Chair"],
  },
  seatHistory: [
    { month: "September 2025", seat: "A-15", section: "MCA" },
    { month: "December 2023", seat: "B-08",  section: "MCA" },
    { month: "November 2023", seat: "A-12",  section: "MCA" },
  ],
  floorPlan: [
    { seat: "A", occupied: true, user: "Alice Johnson" },
    { seat: "A", occupied: true, user: "John Doe", isCurrentUser: true },
    { seat: "A", occupied: true, user: "Bob Smith" },
    { seat: "A", occupied: false, user: null },
    { seat: "A", occupied: true, user: "Carol Davis" },
  ],
}

export function MonthlySeating() {
  const [selectedMonth, setSelectedMonth] = useState("January 2024")
  const { assignedSeat, seatHistory, floorPlan } = monthlySeatingData

  return (
    <div className="space-y-6">
      {/* Current Seat Assignment */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Current Seat Assignment
            </CardTitle>
            <Badge variant="outline" className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {selectedMonth}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div>
                <h3 className="text-2xl font-bold text-primary">{assignedSeat.seatNumber}</h3>
                <p className="text-sm text-muted-foreground">
                  {assignedSeat.floor} • {assignedSeat.section}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {assignedSeat.nearWindow && <Badge variant="secondary">Near Window</Badge>}
                <Badge variant="outline">Reserved</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Amenities</h4>
              <div className="flex flex-wrap gap-1">
                {assignedSeat.amenities.map((amenity) => (
                  <Badge key={amenity} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nearby Seats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Nearby Colleagues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            {floorPlan.map((seat) => (
              <div
                key={seat.seat}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  seat.isCurrentUser
                    ? "bg-primary/5 border-primary/20"
                    : seat.occupied
                      ? "bg-muted/50"
                      : "bg-background"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      seat.isCurrentUser ? "bg-primary" : seat.occupied ? "bg-green-500" : "bg-gray-300"
                    }`}
                  />
                  <div>
                    <p className="font-medium text-sm">{seat.seat}</p>
                    <p className="text-xs text-muted-foreground">{seat.occupied ? seat.user : "Available"}</p>
                  </div>
                </div>
                {seat.isCurrentUser && (
                  <Badge variant="default" className="text-xs">
                    You
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Seating History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Seating History</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {seatHistory.map((entry, index) => (
              <div
                key={entry.month}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  index === 0 ? "bg-primary/5 border border-primary/20" : "bg-muted/30"
                }`}
              >
                <div>
                  <p className="font-medium text-sm">{entry.seat}</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.floor} • {entry.section}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{entry.month}</p>
                  {index === 0 && (
                    <Badge variant="default" className="text-xs">
                      Current
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
