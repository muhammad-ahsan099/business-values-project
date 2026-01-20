import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Database,
  ScanSearch,
  UserCog,
  ShieldAlert,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Data Inventory", href: "/inventory", icon: Database },
  { name: "Scans", href: "/scans", icon: ScanSearch },
  { name: "DSR Center", href: "/dsr", icon: UserCog },
  { name: "Risk & Alerts", href: "/risks", icon: ShieldAlert },
  { name: "Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <img
          src="/favicon.png"
          alt="PrivacyGuard Logo"
          className="h-7 w-7 mr-2"
        />
        <span className="text-lg font-bold tracking-tight">PrivacyGuard</span>
      </div>

      <div className="flex-1 flex flex-col gap-1 p-4">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-sidebar-foreground/70 hover:text-sidebar-foreground cursor-not-allowed opacity-50">
          <Settings className="h-4 w-4" />
          Settings
        </div>
      </div>
    </div>
  );
}
