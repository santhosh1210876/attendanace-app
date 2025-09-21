"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, XCircle, Clock, Search, Filter, Calendar, Download, User } from "lucide-react"
import { useState } from "react"

interface AttendanceRecord {
  date: string
  status: "present" | "absent" | "late"
  checkIn: string | null
  checkOut: string | null
  name: string // Added name field to interface
}

interface AttendanceHistoryProps {
  data: AttendanceRecord[]
}

export function AttendanceHistory({ data }: AttendanceHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const filteredData = data.filter((record) => {
    const matchesSearch = new Date(record.date)
      .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || record.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "late":
        return <Clock className="h-4 w-4 text-orange-500" />
      case "absent":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-primary">Present</Badge>
      case "late":
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            Late
          </Badge>
        )
      case "absent":
        return <Badge variant="destructive">Absent</Badge>
      default:
        return null
    }
  }

  const calculateHours = (checkIn: string | null, checkOut: string | null) => {
    if (!checkIn || !checkOut) return null
    const inTime = new Date(`2000-01-01 ${checkIn}`)
    const outTime = new Date(`2000-01-01 ${checkOut}`)
    const diffMs = outTime.getTime() - inTime.getTime()
    const hours = diffMs / (1000 * 60 * 60)
    return hours.toFixed(1)
  }

  const totalHours = filteredData.reduce((sum, record) => {
    const hours = calculateHours(record.checkIn, record.checkOut)
    return sum + (hours ? Number.parseFloat(hours) : 0)
  }, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Attendance History</CardTitle>
            <CardDescription>Complete record of your attendance • Total: {totalHours.toFixed(1)}h</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="present">Present</SelectItem>
              <SelectItem value="late">Late</SelectItem>
              <SelectItem value="absent">Absent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {paginatedData.length > 0 ? (
            paginatedData.map((record, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {getStatusIcon(record.status)}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {new Date(record.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        <User className="h-3 w-3" />
                        {record.name}
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      {record.checkIn && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          In: {record.checkIn}
                        </span>
                      )}
                      {record.checkOut && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Out: {record.checkOut}
                        </span>
                      )}
                      {calculateHours(record.checkIn, record.checkOut) && (
                        <span className="flex items-center gap-1 font-medium text-primary">
                          <Calendar className="h-3 w-3" />
                          {calculateHours(record.checkIn, record.checkOut)}h
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">{getStatusBadge(record.status)}</div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No attendance records found</p>
              <p className="text-sm">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
              {filteredData.length} records
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-sm font-medium px-3 py-1 bg-muted rounded">
                {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
