
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, FileJson, CalendarDays, ShieldCheck, ClipboardList } from "lucide-react";

export default function Reports() {
  const reports = [
    {
      title: "GDPR Article 30 Record of Processing",
      description: "Complete register of data processing activities, purposes, and data retention periods as required by GDPR Article 30.",
      icon: ClipboardList,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
    },
    {
      title: "DSR Fulfillment Report",
      description: "Summary of all Data Subject Requests (Access, Deletion, Correction) handled in the current period, including response times.",
      icon: ShieldCheck,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20"
    },
    {
      title: "Data Inventory Export",
      description: "Full snapshot of all discovered data assets, classified fields, and current risk assessments.",
      icon: DatabaseIcon,
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20"
    }
  ];

  return (
    <DashboardLayout title="Reports">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, i) => (
          <Card key={i} className="flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${report.color}`}>
                <report.icon className="h-6 w-6" />
              </div>
              <CardTitle className="leading-tight">{report.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className="text-base">
                {report.description}
              </CardDescription>
            </CardContent>
            <CardFooter className="flex gap-3 pt-6 border-t bg-muted/20">
              <Button variant="outline" className="flex-1 gap-2">
                <FileText className="h-4 w-4 text-red-600" />
                PDF
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <FileJson className="h-4 w-4 text-orange-600" />
                JSON
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Scheduled Reports</h3>
        <Card>
           <CardContent className="p-0">
             <div className="divide-y">
               {[1, 2].map((_, i) => (
                 <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/50">
                   <div className="flex items-center gap-4">
                     <div className="p-2 bg-muted rounded-md">
                       <CalendarDays className="h-5 w-5 text-muted-foreground" />
                     </div>
                     <div>
                       <p className="font-medium text-sm">Weekly Compliance Summary</p>
                       <p className="text-xs text-muted-foreground">Every Monday at 9:00 AM • Recipients: 3</p>
                     </div>
                   </div>
                   <Button variant="ghost" size="sm">Edit</Button>
                 </div>
               ))}
             </div>
           </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function DatabaseIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}
