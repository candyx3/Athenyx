import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SeverityBadge } from "@/components/SeverityBadge";
import { Play, BookOpen, Bug, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Demo = () => {
  const navigate = useNavigate();

  const handleStartDemo = () => {
    toast.success("Starting demo scan...");
    navigate("/scan?demo=true");
  };

  const demoFindings = [
    {
      severity: "critical" as const,
      title: "SQL Injection in Login Form",
      description: "Classic SQLi vulnerability demonstrating marker-based detection",
      learningTip: "Always use parameterized queries and input validation",
    },
    {
      severity: "high" as const,
      title: "Reflected XSS in Search",
      description: "User input reflected without proper encoding",
      learningTip: "Implement context-aware output encoding for all user input",
    },
    {
      severity: "medium" as const,
      title: "Missing CSRF Protection",
      description: "State-changing endpoints lack anti-CSRF tokens",
      learningTip: "Use SameSite cookies and CSRF tokens for all state-changing operations",
    },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-accent/10 rounded-full">
              <Shield className="w-12 h-12 text-accent" />
            </div>
          </div>
          <h1 className="text-3xl font-bold">Demo Playground</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Test Athenyx against our intentionally vulnerable demo application.
            Safe environment to explore security testing without any real-world risks.
          </p>
          <Button size="lg" onClick={handleStartDemo} className="gap-2">
            <Play className="w-4 h-4" />
            Run Demo Scan
          </Button>
        </div>

        {/* What You'll Find */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bug className="w-5 h-5 text-destructive" />
            <h2 className="text-xl font-semibold">Sample Vulnerabilities</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Our demo app contains the following intentional security issues:
          </p>
          <div className="space-y-3">
            {demoFindings.map((finding, index) => (
              <Card key={index} className="p-4 border-l-4 border-l-destructive">
                <div className="flex items-start gap-3">
                  <SeverityBadge severity={finding.severity} />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{finding.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{finding.description}</p>
                    <div className="bg-accent/10 rounded p-2">
                      <p className="text-xs text-accent-foreground">
                        <strong>Learning Tip:</strong> {finding.learningTip}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Learning Resources */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-info" />
            <h2 className="text-xl font-semibold">Learning Resources</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { title: "OWASP Top 10", description: "Understanding the most critical web security risks" },
              { title: "Secure Coding", description: "Best practices for writing secure applications" },
              { title: "Plugin Development", description: "Create your own custom security checks" },
              { title: "Report Analysis", description: "How to interpret and act on findings" },
            ].map((resource, index) => (
              <Card key={index} className="p-4 hover:border-primary/40 transition-colors cursor-pointer">
                <h3 className="font-semibold mb-1">{resource.title}</h3>
                <p className="text-xs text-muted-foreground">{resource.description}</p>
              </Card>
            ))}
          </div>
        </Card>

        {/* Safe Environment Notice */}
        <Card className="p-4 bg-accent/10 border-accent/30">
          <p className="text-sm text-accent-foreground">
            <strong>Safe Testing Environment:</strong> The demo app is completely isolated and designed 
            for security testing. All vulnerabilities are intentional and no real data is at risk.
          </p>
        </Card>
      </div>
    </Layout>
  );
};

export default Demo;
