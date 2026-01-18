
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { alertsData } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ShieldCheck, Lock, RefreshCw, EyeOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Risks() {
  const [selectedAlert, setSelectedAlert] = useState<typeof alertsData[0] | null>(null);

  return (
    <DashboardLayout title="Risk & Alerts">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Active Risk Alerts</CardTitle>
            <CardDescription>Proactive compliance monitoring alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Severity</TableHead>
                  <TableHead>Alert</TableHead>
                  <TableHead>Related Asset</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alertsData.map((alert) => (
                  <TableRow 
                    key={alert.id} 
                    className={cn(
                      "cursor-pointer hover:bg-muted/50",
                      selectedAlert?.id === alert.id && "bg-muted/50"
                    )}
                    onClick={() => setSelectedAlert(alert)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          alert.severity === "High" ? "bg-destructive" :
                          alert.severity === "Medium" ? "bg-orange-500" : "bg-yellow-500"
                        )} />
                        {alert.severity}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{alert.alert}</TableCell>
                    <TableCell className="font-mono text-sm text-muted-foreground">{alert.asset}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{alert.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="lg:col-span-1">
          {selectedAlert ? (
            <Card className={cn(
              "shadow-sm border-l-4 h-fit sticky top-6",
              selectedAlert.severity === "High" ? "border-l-destructive" :
              selectedAlert.severity === "Medium" ? "border-l-orange-500" : "border-l-yellow-500"
            )}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className={cn(
                    "h-5 w-5",
                    selectedAlert.severity === "High" ? "text-destructive" :
                    selectedAlert.severity === "Medium" ? "text-orange-500" : "text-yellow-500"
                  )} />
                  <span className="font-semibold text-sm uppercase tracking-wide">
                    {selectedAlert.severity} Severity
                  </span>
                </div>
                <CardTitle className="text-lg leading-tight">{selectedAlert.alert}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-muted/50 rounded-lg text-sm">
                  {selectedAlert.description}
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-sm text-muted-foreground">Recommended Actions</h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3">
                      <Lock className="h-4 w-4 text-primary" />
                      <div className="flex flex-col items-start">
                        <span>Encrypt Column</span>
                        <span className="text-xs text-muted-foreground font-normal">Apply AES-256 encryption</span>
                      </div>
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3">
                      <EyeOff className="h-4 w-4 text-primary" />
                      <div className="flex flex-col items-start">
                        <span>Restrict Access</span>
                        <span className="text-xs text-muted-foreground font-normal">Update IAM policies</span>
                      </div>
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3">
                      <RefreshCw className="h-4 w-4 text-primary" />
                      <div className="flex flex-col items-start">
                        <span>Re-scan after fix</span>
                        <span className="text-xs text-muted-foreground font-normal">Verify remediation</span>
                      </div>
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Mark as Resolved
                </Button>
              </CardFooter>
            </Card>
          ) : (
             <div className="h-full flex items-center justify-center p-8 text-center text-muted-foreground bg-muted/20 rounded-lg border-2 border-dashed border-muted">
               <div className="space-y-2">
                 <AlertTriangle className="h-8 w-8 mx-auto opacity-50" />
                 <p>Select an alert to view remediation details</p>
               </div>
             </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
