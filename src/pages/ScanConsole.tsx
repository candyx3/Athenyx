import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SeverityBadge } from "@/components/SeverityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { mockFindings, mockPlugins } from "@/lib/mockData";
import { useState, useEffect } from "react";
import { StopCircle, Download, Terminal } from "lucide-react";
import { toast } from "sonner";
import { useParams } from "react-router-dom";

const ScanConsole = () => {
  const { scanId } = useParams();
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "[INFO] Scan initialized",
    "[INFO] Loading plugins...",
    "[INFO] Starting SQL Injection Scanner v2.1.0",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 5;
      });

      const newLogs = [
        `[INFO] Testing endpoint /api/login`,
        `[WARN] Potential SQL injection marker detected`,
        `[INFO] Plugin sqli completed phase 1/3`,
        `[INFO] Starting XSS reflection tests`,
      ];

      setLogs(prev => [...prev, newLogs[Math.floor(Math.random() * newLogs.length)]]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleStop = () => {
    toast.success("Scan stopped - cleaning up workers");
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">Live Scan Console</h1>
              <StatusBadge status="running" />
            </div>
            <code className="text-sm text-muted-foreground">https://demo.athenyx.app</code>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Logs
            </Button>
            <Button variant="destructive" onClick={handleStop} className="gap-2">
              <StopCircle className="w-4 h-4" />
              Stop Scan
            </Button>
          </div>
        </div>

        {/* Plugin Progress */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Plugin Progress</h2>
          <div className="space-y-3">
            {mockPlugins.slice(0, 5).map((plugin, index) => (
              <div key={plugin.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{plugin.name}</span>
                  <span className="text-muted-foreground">
                    {index === 0 ? Math.round(progress) : index < 2 ? "Queued" : "Pending"}%
                  </span>
                </div>
                <Progress 
                  value={index === 0 ? progress : index < 2 ? 0 : 0} 
                  className="h-2"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Live Logs */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-semibold">Live Logs</h2>
          </div>
          <div className="bg-background border rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs space-y-1">
            {logs.map((log, index) => (
              <div key={index} className="text-muted-foreground">
                <span className="text-accent">[{new Date().toLocaleTimeString()}]</span> {log}
              </div>
            ))}
          </div>
        </Card>

        {/* Findings */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Findings ({mockFindings.length})</h2>
          <div className="space-y-3">
            {mockFindings.map((finding) => (
              <Card key={finding.id} className="p-4 border-l-4 border-l-destructive">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <SeverityBadge severity={finding.severity} />
                      <span className="font-semibold">{finding.title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{finding.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-muted-foreground mb-1">Evidence:</p>
                    <code className="text-foreground">{finding.evidence}</code>
                  </div>
                  <div className="bg-accent/10 rounded p-2">
                    <p className="text-muted-foreground mb-1">Remediation:</p>
                    <p className="text-foreground">{finding.remediation}</p>
                  </div>
                  <p className="text-muted-foreground">
                    Plugin: {finding.plugin_name} • {new Date(finding.timestamp).toLocaleString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default ScanConsole;
