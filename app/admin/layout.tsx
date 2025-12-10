import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, Calendar, Settings, LogOut } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-slate-900 text-white hidden md:block">
        <div className="flex flex-col h-full py-4">
          <div className="px-4 py-2">
            <h2 className="text-lg font-semibold tracking-tight mb-4 text-blue-400">Admin Portal</h2>
            <div className="space-y-1">
              <Link href="/admin">
                <Button variant="ghost" className="w-full justify-start hover:bg-slate-800 hover:text-white">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Overview
                </Button>
              </Link>
              <Link href="/admin/bookings">
                <Button variant="ghost" className="w-full justify-start hover:bg-slate-800 hover:text-white">
                  <Calendar className="mr-2 h-4 w-4" />
                  Bookings
                </Button>
              </Link>
              <Link href="/admin/customers">
                <Button variant="ghost" className="w-full justify-start hover:bg-slate-800 hover:text-white">
                  <Users className="mr-2 h-4 w-4" />
                  Customers
                </Button>
              </Link>
              <Link href="/admin/settings">
                <Button variant="ghost" className="w-full justify-start hover:bg-slate-800 hover:text-white">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-auto px-4 py-2">
            <Button variant="ghost" className="w-full justify-start text-red-400 hover:bg-slate-800 hover:text-red-300">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8 bg-slate-50">
        {children}
      </main>
    </div>
  );
}
