import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { SeverityBadge } from "@/components/SeverityBadge";
import { mockScans } from "@/lib/mockData";
import { Link } from "react-router-dom";
import { Activity, Clock, FileSearch, Plus, TrendingUp } from "lucide-react";
import { Severity } from "@/types/scanner";

const Dashboard = () => {
  const totalFindings = mockScans.reduce((acc, scan) => {
    Object.values(scan.findings_count).forEach(count => acc += count);
    return acc;
  }, 0);

  const avgDuration = Math.round(
    mockScans.filter(s => s.duration).reduce((acc, s) => acc + (s.duration || 0), 0) /
    mockScans.filter(s => s.duration).length
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Monitor your security scans and findings</p>
          </div>
          <div className="flex gap-2">
            <Link to="/demo">
              <Button variant="outline" className="gap-2">
                <Activity className="w-4 h-4" />
                Run Demo Scan
              </Button>
            </Link>
            <Link to="/scan">
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                New Scan
              </Button>
            </Link>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileSearch className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Scans</p>
                <p className="text-2xl font-bold">{mockScans.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Findings</p>
                <p className="text-2xl font-bold">{totalFindings}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-info/10 rounded-lg">
                <Clock className="w-5 h-5 text-info" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Duration</p>
                <p className="text-2xl font-bold">{avgDuration}s</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Activity className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Scans</p>
                <p className="text-2xl font-bold">
                  {mockScans.filter(s => s.status === 'running').length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Scans List */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Scans</h2>
          <div className="space-y-3">
            {mockScans.map((scan) => (
              <Link key={scan.id} to={`/console/${scan.id}`}>
                <Card className="p-4 hover:border-primary/40 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <StatusBadge status={scan.status} />
                        <code className="text-sm text-foreground">{scan.target_url}</code>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Profile: {scan.profile}</span>
                        <span>Started: {new Date(scan.started_at).toLocaleString()}</span>
                        {scan.duration && <span>Duration: {scan.duration}s</span>}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {(['critical', 'high', 'medium', 'low', 'info'] as Severity[]).map((severity) => {
                        const count = scan.findings_count[severity];
                        if (count === 0) return null;
                        return (
                          <div key={severity} className="flex items-center gap-1">
                            <SeverityBadge severity={severity} />
                            <span className="text-sm font-mono">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
