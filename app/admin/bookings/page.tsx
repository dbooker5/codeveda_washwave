import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

export default function BookingsPage() {
  const bookings = [
    { id: "BK-7890", customer: "Olivia Martin", service: "Premium Detail", date: "Oct 24, 2024", total: "$45.00", status: "Confirmed" },
    { id: "BK-7891", customer: "Jackson Lee", service: "Express Wash", date: "Oct 24, 2024", total: "$15.00", status: "Pending" },
    { id: "BK-7892", customer: "Isabella Nguyen", service: "Ultimate Protection", date: "Oct 23, 2024", total: "$85.00", status: "Completed" },
    { id: "BK-7893", customer: "William Kim", service: "Express Wash", date: "Oct 23, 2024", total: "$15.00", status: "Completed" },
    { id: "BK-7894", customer: "Sofia Davis", service: "Premium Detail", date: "Oct 22, 2024", total: "$45.00", status: "Cancelled" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
          <p className="text-muted-foreground">Manage and validate customer bookings.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">Export</Button>
            <Button>Create Booking</Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search bookings..." className="pl-8" />
        </div>
        <Button variant="outline" size="icon">
             <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-md border bg-white">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm text-left">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">ID</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Customer</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Service</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Total</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle font-medium">{booking.id}</td>
                  <td className="p-4 align-middle">{booking.customer}</td>
                  <td className="p-4 align-middle">{booking.service}</td>
                  <td className="p-4 align-middle">{booking.date}</td>
                  <td className="p-4 align-middle">{booking.total}</td>
                  <td className="p-4 align-middle">
                    <Badge variant={
                        booking.status === "Confirmed" ? "default" :
                        booking.status === "Completed" ? "secondary" :
                        booking.status === "Pending" ? "outline" : "destructive"
                    }>
                        {booking.status}
                    </Badge>
                  </td>
                  <td className="p-4 align-middle text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
