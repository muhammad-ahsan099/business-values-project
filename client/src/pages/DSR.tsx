
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { dsrRequests, dsrMatches } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, X, Download, Trash2, Clock, Calendar } from "lucide-react";
import { toast } from "sonner";

export default function DSR() {
  const [selectedRequest, setSelectedRequest] = useState<typeof dsrRequests[0] | null>(null);

  const handleApprove = () => {
    toast.success("Request approved", { description: "Access report generated successfully." });
  };

  return (
    <DashboardLayout title="DSR Center">
      <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-140px)]">
        {/* Left: Request List */}
        <Card className="w-full md:w-1/3 h-full flex flex-col shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle>Requests</CardTitle>
            <CardDescription>Manage incoming DSRs</CardDescription>
          </CardHeader>
          <div className="px-6 pb-2">
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="review">Review</TabsTrigger>
                <TabsTrigger value="closed">Closed</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="divide-y">
              {dsrRequests.map((req) => (
                <div 
                  key={req.id}
                  className={`p-4 hover:bg-muted/50 cursor-pointer transition-colors ${selectedRequest?.id === req.id ? 'bg-muted/50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                  onClick={() => setSelectedRequest(req)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="font-mono text-[10px]">{req.id}</Badge>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      req.status === 'Ready' ? 'bg-green-100 text-green-700' : 
                      req.status === 'Review Required' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <h4 className="font-medium text-sm">{req.name}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{req.requester}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${req.type === 'Deletion' ? 'bg-red-500' : 'bg-blue-500'}`} />
                      {req.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {req.deadline} left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Right: Request Detail */}
        <div className="flex-1 h-full overflow-hidden flex flex-col">
          {selectedRequest ? (
            <div className="space-y-6 h-full overflow-y-auto pr-2 pb-10">
              {/* Header Info */}
              <Card className="shadow-sm">
                <CardHeader className="pb-4">
                  <div className="flex justify-between">
                    <div className="flex gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary text-lg">
                          {selectedRequest.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-xl">{selectedRequest.name}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span>{selectedRequest.requester}</span>
                          <span>•</span>
                          <span>Submitted {selectedRequest.submitted}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <Badge variant="outline" className="mb-1 text-lg py-1 px-3">
                         {selectedRequest.type} Request
                       </Badge>
                       <div className="text-sm font-medium text-destructive flex items-center justify-end gap-1 mt-1">
                         <Calendar className="w-4 h-4" />
                         Due in {selectedRequest.deadline}
                       </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Matched Data */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>Matched Personal Data</CardTitle>
                  <CardDescription>Data found across connected systems associated with {selectedRequest.requester}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Data Source</TableHead>
                        <TableHead>Field</TableHead>
                        <TableHead>Match Type</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {dsrMatches.map((match, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">{match.source}</TableCell>
                          <TableCell className="font-mono text-sm">{match.field}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="font-normal text-xs">
                              {match.matchType}
                            </Badge>
                          </TableCell>
                          <TableCell>{(match.confidence * 100).toFixed(0)}%</TableCell>
                          <TableCell>
                            {match.status === 'Approved' ? (
                              <span className="text-green-600 flex items-center gap-1 text-sm font-medium">
                                <Check className="w-4 h-4" /> Approved
                              </span>
                            ) : (
                              <span className="text-orange-600 flex items-center gap-1 text-sm font-medium">
                                <Clock className="w-4 h-4" /> Pending
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {match.status === 'Pending' && (
                              <div className="flex gap-1">
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50">
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card className="shadow-sm border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle>Fulfillment Actions</CardTitle>
                  <CardDescription>Review matches before generating final report</CardDescription>
                </CardHeader>
                <CardFooter className="flex gap-4">
                  {selectedRequest.type === 'Access' ? (
                    <Button onClick={handleApprove} className="gap-2">
                      <Download className="w-4 h-4" />
                      Generate Access Report
                    </Button>
                  ) : (
                    <Button onClick={handleApprove} variant="destructive" className="gap-2">
                      <Trash2 className="w-4 h-4" />
                      Execute Deletion
                    </Button>
                  )}
                  <Button variant="outline">Reject Request</Button>
                </CardFooter>
              </Card>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground bg-muted/20 rounded-lg border-2 border-dashed border-muted">
              Select a request to view details
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
