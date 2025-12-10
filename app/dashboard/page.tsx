import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin } from "lucide-react";

export default function DashboardPage() {
  const bookings = [
    {
      id: "BK-7890",
      service: "Premium Detail",
      date: "Oct 24, 2024",
      time: "10:00 AM",
      status: "Confirmed",
      vehicle: "Tesla Model 3 (ABC-123)",
    },
    {
      id: "BK-1234",
      service: "Express Wash",
      date: "Oct 10, 2024",
      time: "02:00 PM",
      status: "Completed",
      vehicle: "Tesla Model 3 (ABC-123)",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Access Dashboard</h1>
          <p className="text-muted-foreground">Manage your bookings and viewing usage history.</p>
        </div>
        <Link href="/book">
          <Button>New Booking</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Free Washes Earned</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">1 more to get another free wash!</p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-semibold tracking-tight pt-6">Recent Bookings</h2>
      <div className="grid gap-4">
        {bookings.map((booking) => (
          <Card key={booking.id}>
            <CardHeader className="p-4 md:p-6 grid md:grid-cols-4 items-center gap-4">
              <div className="space-y-1">
                <CardTitle className="text-base">{booking.service}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Calendar className="h-3 w-3" /> {booking.date} at {booking.time}
                </CardDescription>
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Vehicle:</span> {booking.vehicle}
              </div>
              <div>
                <Badge variant={booking.status === "Completed" ? "secondary" : "default"}>
                  {booking.status}
                </Badge>
              </div>
              <div className="text-right">
                <Link href="/ticket">
                  <Button variant="outline" size="sm">View Ticket</Button>
                </Link>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
