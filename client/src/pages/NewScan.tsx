
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Database, FileText, Cloud, Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function NewScan() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [sourceType, setSourceType] = useState<string | null>(null);

  const handleNext = () => {
    if (step === 1 && !sourceType) {
      toast.error("Please select a data source type");
      return;
    }
    if (step === 3) {
      toast.success("Scan started", {
        description: "Your data is being processed and classified.",
      });
      setLocation("/scans");
      return;
    }
    setStep(step + 1);
  };

  const sources = [
    { id: 'db', name: 'Database', icon: Database, desc: 'Connect to PostgreSQL, MySQL, MongoDB' },
    { id: 'file', name: 'File Upload', icon: FileText, desc: 'Upload CSV, JSON, or Excel files' },
    { id: 'cloud', name: 'Cloud Storage', icon: Cloud, desc: 'Scan AWS S3, Google Drive, Azure' },
  ];

  return (
    <DashboardLayout title="Configure New Scan">
      <div className="max-w-2xl mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${
                step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step > s ? <Check className="h-4 w-4" /> : s}
              </div>
              <span className={`text-sm font-medium ${step >= s ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s === 1 ? 'Source' : s === 2 ? 'Configure' : 'Review'}
              </span>
              {s < 3 && <div className="w-12 h-[2px] bg-muted mx-2" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-2xl font-bold">Select Data Source</h2>
              <p className="text-muted-foreground mt-1">Choose the type of data you want to scan for PII</p>
            </div>
            <div className="grid gap-4">
              {sources.map((src) => (
                <div
                  key={src.id}
                  onClick={() => setSourceType(src.id)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all hover:border-primary/50 flex items-center gap-6 ${
                    sourceType === src.id ? 'border-primary bg-primary/5 shadow-md' : 'border-border bg-card'
                  }`}
                >
                  <div className={`p-3 rounded-lg ${sourceType === src.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <src.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">{src.name}</h4>
                    <p className="text-sm text-muted-foreground">{src.desc}</p>
                  </div>
                  {sourceType === src.id && <Check className="h-6 w-6 text-primary ml-auto" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-2xl font-bold">Configure Connection</h2>
              <p className="text-muted-foreground mt-1">Provide details for the selected data source</p>
            </div>
            <Card>
              <CardContent className="pt-6 space-y-4">
                {sourceType === 'file' ? (
                  <div className="border-2 border-dashed border-muted rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer group">
                    <div className="p-4 bg-primary/5 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-bold text-lg">Click to upload or drag & drop</h4>
                    <p className="text-sm text-muted-foreground mt-1">CSV, JSON, XLSX up to 50MB</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Connection Name</Label>
                      <Input placeholder="e.g. Production Database" />
                    </div>
                    <div className="space-y-2">
                      <Label>Host / Endpoint</Label>
                      <Input placeholder="db.example.com" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Username</Label>
                        <Input placeholder="admin" />
                      </div>
                      <div className="space-y-2">
                        <Label>Password</Label>
                        <Input type="password" placeholder="••••••••" />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-2xl font-bold">Review Scan Configuration</h2>
              <p className="text-muted-foreground mt-1">Confirm your settings before starting the discovery process</p>
            </div>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Source Type</span>
                  <span className="font-bold uppercase">{sourceType}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Classification Mode</span>
                  <span className="font-bold uppercase">AI-Enhanced</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Sensitivity Level</span>
                  <span className="font-bold uppercase">Strict</span>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg flex gap-3 mt-4">
                  <ArrowRight className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    This scan will analyze approximately 100,000 records. Estimated completion time: 5 minutes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="mt-8 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => step > 1 ? setStep(step - 1) : setLocation("/scans")}
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          <Button onClick={handleNext} size="lg" className="px-8 font-bold gap-2">
            {step === 3 ? 'Start Discovery Scan' : 'Continue'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
