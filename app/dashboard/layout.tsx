import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Car, Clock, User, LogOut } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-muted/40 hidden md:block">
        <div className="flex flex-col h-full py-4">
          <div className="px-4 py-2">
            <h2 className="text-lg font-semibold tracking-tight mb-4">My Account</h2>
            <div className="space-y-1">
              <Link href="/dashboard">
                <Button variant="secondary" className="w-full justify-start">
                  <Clock className="mr-2 h-4 w-4" />
                  Bookings
                </Button>
              </Link>
              <Link href="/dashboard/profile">
                <Button variant="ghost" className="w-full justify-start">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Button>
              </Link>
              <Link href="/dashboard/cars">
                <Button variant="ghost" className="w-full justify-start">
                  <Car className="mr-2 h-4 w-4" />
                  My Cars
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-auto px-4 py-2">
            <Button variant="outline" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
