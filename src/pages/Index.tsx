import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Lock, AlertTriangle, CheckCircle, Code } from "lucide-react";
import { Layout } from "@/components/Layout";

const Index = () => {
  return (
    <Layout>
      <div className="space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 py-12">
          <div className="flex justify-center">
            <Shield className="w-24 h-24 text-primary drop-shadow-glow-primary animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Athenyx
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Plugin-based vulnerability scanner with enterprise-grade security checks.
            Detect SQLi, XSS, CSRF, and more with non-destructive testing.
          </p>
          
          <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-sm text-warning-foreground font-medium">Safe Usage Notice</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Only scan targets you own or have explicit permission to test.
                  All checks use non-destructive markers. Consent required for external targets.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link to="/scan?demo=true">
              <Button size="lg" className="gap-2">
                <Zap className="w-4 h-4" />
                Quick Start Demo
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="gap-2">
                <Shield className="w-4 h-4" />
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-3 border-primary/20 hover:border-primary/40 transition-colors">
            <Code className="w-10 h-10 text-primary" />
            <h3 className="text-lg font-semibold">Plugin Architecture</h3>
            <p className="text-sm text-muted-foreground">
              9 isolated security plugins with strict JSON contracts. Each runs in sandboxed containers with defined resource limits.
            </p>
          </Card>

          <Card className="p-6 space-y-3 border-accent/20 hover:border-accent/40 transition-colors">
            <CheckCircle className="w-10 h-10 text-accent" />
            <h3 className="text-lg font-semibold">Non-Destructive Testing</h3>
            <p className="text-sm text-muted-foreground">
              Marker-based detection ensures zero damage to target systems. Safe for production environments with proper consent.
            </p>
          </Card>

          <Card className="p-6 space-y-3 border-info/20 hover:border-info/40 transition-colors">
            <Lock className="w-10 h-10 text-info" />
            <h3 className="text-lg font-semibold">Comprehensive Coverage</h3>
            <p className="text-sm text-muted-foreground">
              SQLi, XSS, CSRF, Open Redirects, File Upload, Security Headers, Data Exposure, and Session vulnerabilities.
            </p>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Security Plugins", value: "9" },
            { label: "Check Types", value: "50+" },
            { label: "Avg Scan Time", value: "~30m" },
            { label: "False Positive Rate", value: "<2%" },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 text-center">
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Index;
