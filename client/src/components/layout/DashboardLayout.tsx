
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title = "Dashboard" }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={title} />
        <ScrollArea className="flex-1">
          <main className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
            {children}
          </main>
        </ScrollArea>
      </div>
    </div>
  );
}
