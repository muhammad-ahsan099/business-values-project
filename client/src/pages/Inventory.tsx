
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { inventoryData } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Database, FileText, Server, AlertCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Inventory() {
  const [selectedAsset, setSelectedAsset] = useState<typeof inventoryData[0] | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleRowClick = (asset: typeof inventoryData[0]) => {
    setSelectedAsset(asset);
    setIsSheetOpen(true);
  };

  return (
    <DashboardLayout title="Data Inventory">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Data Assets</CardTitle>
          <CardDescription>All connected data sources and their compliance status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Personal Data Found</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryData.map((asset) => (
                <TableRow 
                  key={asset.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleRowClick(asset)}
                >
                  <TableCell className="font-medium flex items-center gap-2">
                    {asset.type.includes("SQL") || asset.type.includes("Mongo") ? (
                      <Database className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    )}
                    {asset.name}
                  </TableCell>
                  <TableCell>{asset.type}</TableCell>
                  <TableCell className="font-mono">{asset.records}</TableCell>
                  <TableCell className="max-w-[200px] truncate" title={asset.personalData}>
                    {asset.personalData}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        asset.risk === "High" && "bg-destructive/10 text-destructive border-destructive/20",
                        asset.risk === "Medium" && "bg-orange-500/10 text-orange-600 border-orange-500/20",
                        asset.risk === "Low" && "bg-green-500/10 text-green-600 border-green-500/20",
                      )}
                    >
                      {asset.risk}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              {selectedAsset?.name}
            </SheetTitle>
            <SheetDescription>
              Detailed scan results and risk assessment
            </SheetDescription>
          </SheetHeader>
          
          <div className="mt-6 space-y-6">
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-muted-foreground">General Info</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/50 rounded-md">
                  <span className="text-xs text-muted-foreground block">Rows Scanned</span>
                  <span className="text-lg font-mono font-medium">{selectedAsset?.records}</span>
                </div>
                <div className="p-3 bg-muted/50 rounded-md">
                  <span className="text-xs text-muted-foreground block">Last Scanned</span>
                  <span className="text-lg font-mono font-medium">2 hours ago</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-muted-foreground">Detected Fields</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 border rounded-md">
                  <span className="font-mono text-sm">email</span>
                  <Badge variant="secondary" className="text-orange-600">Medium</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border rounded-md">
                  <span className="font-mono text-sm">full_name</span>
                  <Badge variant="secondary" className="text-orange-600">Medium</Badge>
                </div>
                {selectedAsset?.name === "payments_table" && (
                  <div className="flex items-center justify-between p-2 border rounded-md bg-destructive/5 border-destructive/20">
                    <span className="font-mono text-sm">iban</span>
                    <Badge variant="destructive">High</Badge>
                  </div>
                )}
                <div className="flex items-center justify-between p-2 border rounded-md">
                  <span className="font-mono text-sm">phone_number</span>
                  <Badge variant="secondary" className="text-orange-600">Medium</Badge>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button className="w-full">View Detailed Findings</Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  );
}
