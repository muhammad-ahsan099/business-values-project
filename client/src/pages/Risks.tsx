import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { alertsData } from "@/lib/mockData";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "text-red-600 bg-red-50 border-red-200";
    case "High":
      return "text-orange-600 bg-orange-50 border-orange-200";
    case "Medium":
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "Low":
      return "text-blue-600 bg-blue-50 border-blue-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "🔴";
    case "High":
      return "🟠";
    case "Medium":
      return "🟡";
    case "Low":
      return "🔵";
    default:
      return "⚪";
  }
};

export default function Risks() {
  const [selectedAlert, setSelectedAlert] = useState<
    (typeof alertsData)[0] | null
  >(null);

  return (
    <DashboardLayout title="Risk & Alerts">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold">🚨 Open Risk Alerts</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Dashboard View — Proactive compliance monitoring
          </p>
        </div>

        {/* Alerts Grid */}
        {!selectedAlert ? (
          <div className="space-y-4">
            {alertsData.map((alert) => (
              <Card
                key={alert.id}
                className={cn(
                  "cursor-pointer hover:shadow-md transition-shadow border-l-4",
                  alert.severity === "Critical" && "border-l-red-500",
                  alert.severity === "High" && "border-l-orange-500",
                  alert.severity === "Medium" && "border-l-yellow-500",
                  alert.severity === "Low" && "border-l-blue-500",
                )}
                onClick={() => setSelectedAlert(alert)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">
                          {getSeverityIcon(alert.severity)}
                        </span>
                        <Badge
                          className={cn(
                            "font-semibold",
                            getSeverityColor(alert.severity),
                          )}
                        >
                          [{alert.severity.toUpperCase()}]
                        </Badge>
                        <span className="font-bold text-lg">{alert.alert}</span>
                      </div>
                      <div className="space-y-1 text-sm mt-3">
                        <p>{alert.description}</p>
                        {alert.gdprReference && (
                          <p className="text-muted-foreground">
                            ⚠ {alert.gdprReference}
                          </p>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 ml-4" />
                  </div>
                </CardHeader>
                <CardFooter className="pt-3 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAlert(alert);
                    }}
                  >
                    View details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          // Expanded Detail View
          <div className="space-y-4">
            <Button
              variant="ghost"
              onClick={() => setSelectedAlert(null)}
              className="mb-2"
            >
              ← Back to all alerts
            </Button>

            <Card
              className={cn(
                "border-l-4",
                selectedAlert.severity === "Critical" && "border-l-red-500",
                selectedAlert.severity === "High" && "border-l-orange-500",
                selectedAlert.severity === "Medium" && "border-l-yellow-500",
                selectedAlert.severity === "Low" && "border-l-blue-500",
              )}
            >
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">
                    {getSeverityIcon(selectedAlert.severity)}
                  </span>
                  <CardTitle className="text-2xl">
                    {selectedAlert.alert} — Details
                  </CardTitle>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Details Section */}
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  {selectedAlert.asset && (
                    <div>
                      <span className="font-medium">Affected system:</span>{" "}
                      <span className="font-mono text-sm">
                        {selectedAlert.asset}
                      </span>
                    </div>
                  )}
                  {selectedAlert.recordsImpacted && (
                    <div>
                      <span className="font-medium">Records impacted:</span>{" "}
                      {selectedAlert.recordsImpacted}
                    </div>
                  )}
                  {selectedAlert.policyReference && (
                    <div>
                      <span className="font-medium">Policy reference:</span>{" "}
                      {selectedAlert.policyReference}
                    </div>
                  )}
                  {selectedAlert.affectedField && (
                    <div>
                      <span className="font-medium">Sensitive field:</span>{" "}
                      <span className="font-mono text-sm">
                        {selectedAlert.affectedField}
                      </span>
                    </div>
                  )}
                  {selectedAlert.vendor && (
                    <div>
                      <span className="font-medium">Vendor:</span>{" "}
                      {selectedAlert.vendor}
                    </div>
                  )}
                  {selectedAlert.vendorLocation && (
                    <div>
                      <span className="font-medium">Vendor location:</span>{" "}
                      {selectedAlert.vendorLocation}
                    </div>
                  )}
                  {selectedAlert.dataCategories && (
                    <div>
                      <span className="font-medium">Data categories:</span>{" "}
                      {selectedAlert.dataCategories}
                    </div>
                  )}
                  {selectedAlert.processingRole && (
                    <div>
                      <span className="font-medium">Processing role:</span>{" "}
                      {selectedAlert.processingRole}
                    </div>
                  )}
                  {selectedAlert.dpaStatus && (
                    <div>
                      <span className="font-medium">DPA status:</span>{" "}
                      <Badge variant="destructive">
                        {selectedAlert.dpaStatus}
                      </Badge>
                    </div>
                  )}
                  {selectedAlert.lastUpdate && (
                    <div>
                      <span className="font-medium">Last contract update:</span>{" "}
                      {selectedAlert.lastUpdate}
                    </div>
                  )}
                </div>

                {/* Issue Description */}
                <div className="space-y-2">
                  <h4 className="font-semibold">Detected issue:</h4>
                  <p className="text-sm leading-relaxed">
                    {selectedAlert.description}
                  </p>
                </div>

                {/* GDPR Reference */}
                {selectedAlert.gdprReference && (
                  <div className="space-y-2">
                    <h4 className="font-semibold">GDPR reference:</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedAlert.gdprReference}
                    </p>
                  </div>
                )}

                {/* Risk Level */}
                <div className="space-y-2">
                  <h4 className="font-semibold">
                    Risk level:{" "}
                    <Badge className={getSeverityColor(selectedAlert.severity)}>
                      {selectedAlert.severity}
                    </Badge>
                  </h4>
                  {selectedAlert.severity === "Critical" && (
                    <p className="text-sm text-muted-foreground">
                      Failure to remediate may result in regulatory exposure
                      during audit or complaint review.
                    </p>
                  )}
                  {selectedAlert.severity === "High" && (
                    <p className="text-sm text-muted-foreground">
                      Exposure increases risk of unauthorized access and
                      reportable data breach.
                    </p>
                  )}
                </div>

                {/* Recommended Actions */}
                {selectedAlert.actions && selectedAlert.actions.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold">Recommended actions:</h4>
                    <ul className="space-y-2 ml-6">
                      {selectedAlert.actions.map((action, idx) => (
                        <li key={idx} className="list-disc text-sm">
                          <span className="font-medium">{action.label}</span>
                          {action.description && (
                            <span className="text-muted-foreground">
                              {" "}
                              — {action.description}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>

              {/* Action Buttons */}
              <CardFooter className="border-t pt-6 flex gap-3">
                {selectedAlert.buttons &&
                  selectedAlert.buttons.map((button, idx) => (
                    <Button
                      key={idx}
                      variant={button.variant as "default" | "outline"}
                      className="flex-1"
                    >
                      {button.label}
                    </Button>
                  ))}
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
