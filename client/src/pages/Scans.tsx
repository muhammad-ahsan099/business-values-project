
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { scanHistory, scanFindings } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Search, Play, Plus, History, Filter } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

export default function Scans() {
  const [activeScan, setActiveScan] = useState(scanHistory[0]);
  const [, setLocation] = useLocation();

  const handleStartScan = () => {
    setLocation("/scans/new");
  };

  return (
    <DashboardLayout title="Data Discovery Scans">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Automated Discovery</h2>
          <p className="text-muted-foreground">Manage and monitor automated data classification jobs</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button onClick={handleStartScan} className="gap-2">
            <Play className="h-4 w-4" />
            Run New Scan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Scan History */}
        <Card className="md:col-span-1 h-fit shadow-sm border-border/50">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Scan History</CardTitle>
              <CardDescription>Recent discovery jobs</CardDescription>
            </div>
            <History className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {scanHistory.map((scan) => (
                <div 
                  key={scan.id} 
                  className={`p-4 cursor-pointer transition-all hover:bg-muted/50 ${activeScan.id === scan.id ? 'bg-muted/50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                  onClick={() => setActiveScan(scan)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-mono text-[10px] font-bold text-primary uppercase tracking-wider">{scan.id}</span>
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">{scan.date}</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-2">{scan.source}</h4>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20 text-[10px] px-2 py-0 h-5 font-medium">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                    <span className="text-xs font-mono font-medium text-muted-foreground">{scan.findings} findings</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <div className="p-4 bg-muted/20 border-t">
            <Button variant="ghost" size="sm" className="w-full text-xs h-8">View All History</Button>
          </div>
        </Card>

        {/* Right Column: Scan Details */}
        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-sm border-border/50">
            <CardHeader className="border-b pb-4 bg-muted/10">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <CardTitle className="text-xl">Results: {activeScan.source}</CardTitle>
                    <Badge variant="secondary" className="font-mono text-xs px-2">{activeScan.id}</Badge>
                  </div>
                  <CardDescription>Comprehensive discovery report completed {activeScan.date}</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold font-mono text-primary leading-none">{activeScan.findings}</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Total PII Findings</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-8">
              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                  <div className="text-blue-600 dark:text-blue-400 font-bold text-[10px] uppercase tracking-wider mb-2">Personal Data</div>
                  <div className="text-2xl font-bold font-mono">{activeScan.findings}</div>
                </div>
                <div className="p-4 rounded-xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                  <div className="text-red-600 dark:text-red-400 font-bold text-[10px] uppercase tracking-wider mb-2">High Sensitivity</div>
                  <div className="text-2xl font-bold font-mono">1,204</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-900/30">
                  <div className="text-slate-600 dark:text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-2">Total Scanned</div>
                  <div className="text-2xl font-bold font-mono">92,000</div>
                </div>
              </div>

              {/* Findings Table */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" />
                    Detected Field Analysis
                  </h3>
                  <Button variant="ghost" size="sm" className="h-8 text-xs font-medium">Export Findings</Button>
                </div>
                <div className="rounded-md border border-border/50 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead className="font-bold text-[11px] uppercase tracking-wider">Field Name</TableHead>
                        <TableHead className="font-bold text-[11px] uppercase tracking-wider">Classification</TableHead>
                        <TableHead className="font-bold text-[11px] uppercase tracking-wider">Sensitivity</TableHead>
                        <TableHead className="font-bold text-[11px] uppercase tracking-wider">ML Confidence</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {scanFindings.map((finding, i) => (
                        <TableRow key={i} className="hover:bg-muted/20">
                          <TableCell className="font-mono text-xs font-semibold">{finding.field}</TableCell>
                          <TableCell className="text-sm">{finding.type}</TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline"
                              className={cn(
                                "text-[10px] px-2 py-0 h-5 font-bold uppercase tracking-tight",
                                finding.sensitivity === "High" ? "bg-red-500/10 text-red-600 border-red-500/20" :
                                finding.sensitivity === "Medium" ? "bg-orange-500/10 text-orange-600 border-orange-500/20" :
                                "bg-slate-500/10 text-slate-600 border-slate-500/20"
                              )}
                            >
                              {finding.sensitivity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Progress value={finding.confidence * 100} className="w-20 h-1.5 bg-muted" />
                              <span className="text-[11px] font-mono font-bold text-muted-foreground">
                                {(finding.confidence * 100).toFixed(0)}%
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
