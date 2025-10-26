import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { mockPlugins } from "@/lib/mockData";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Play, AlertTriangle, Settings } from "lucide-react";
import { toast } from "sonner";
import { ScanProfile } from "@/types/scanner";

const ScanSetup = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isDemo = searchParams.get("demo") === "true";

  const [url, setUrl] = useState(isDemo ? "https://demo.athenyx.app" : "");
  const [profile, setProfile] = useState<ScanProfile>(isDemo ? "quick" : "full");
  const [selectedPlugins, setSelectedPlugins] = useState<string[]>(
    isDemo ? ["sqli", "xss-reflected", "security-headers"] : mockPlugins.map(p => p.id)
  );
  const [consent, setConsent] = useState(false);
  const [throttle, setThrottle] = useState("100");
  const [timeout, setTimeout] = useState("30");

  useEffect(() => {
    if (profile === "quick") {
      setSelectedPlugins(["sqli", "xss-reflected", "security-headers"]);
    } else if (profile === "full") {
      setSelectedPlugins(mockPlugins.map(p => p.id));
    }
  }, [profile]);

  const handleStartScan = () => {
    if (!url) {
      toast.error("Please enter a target URL");
      return;
    }
    if (!consent) {
      toast.error("You must provide consent before scanning");
      return;
    }
    
    toast.success("Scan started successfully");
    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Scan Setup</h1>
          <p className="text-muted-foreground">Configure your security scan parameters</p>
        </div>

        {/* Target Configuration */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Target Configuration</h2>
          
          <div className="space-y-2">
            <Label htmlFor="url">Target URL</Label>
            <Input
              id="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile">Scan Profile</Label>
            <Select value={profile} onValueChange={(v) => setProfile(v as ScanProfile)}>
              <SelectTrigger id="profile">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quick">Quick Scan (~10 min)</SelectItem>
                <SelectItem value="full">Full Scan (~30 min)</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Plugin Selection */}
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Security Plugins</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {mockPlugins.map((plugin) => (
              <div
                key={plugin.id}
                className="flex items-start gap-3 p-3 border rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <Checkbox
                  id={plugin.id}
                  checked={selectedPlugins.includes(plugin.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedPlugins([...selectedPlugins, plugin.id]);
                    } else {
                      setSelectedPlugins(selectedPlugins.filter(id => id !== plugin.id));
                    }
                  }}
                  disabled={profile !== "custom"}
                />
                <div className="flex-1">
                  <Label htmlFor={plugin.id} className="font-medium cursor-pointer">
                    {plugin.name}
                  </Label>
                  <p className="text-xs text-muted-foreground">{plugin.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Advanced Options */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">Advanced Options</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="throttle">Request Throttle (ms)</Label>
              <Input
                id="throttle"
                type="number"
                value={throttle}
                onChange={(e) => setThrottle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeout">Request Timeout (s)</Label>
              <Input
                id="timeout"
                type="number"
                value={timeout}
                onChange={(e) => setTimeout(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Consent */}
        <Card className="p-6 space-y-4 border-warning/30">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="font-semibold text-warning-foreground">Legal Consent Required</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You must have explicit authorization to scan the target URL. Unauthorized scanning may be illegal.
                </p>
              </div>
              
              <div className="flex items-start gap-2">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(checked) => setConsent(checked as boolean)}
                />
                <Label htmlFor="consent" className="text-sm cursor-pointer">
                  I confirm that I own this target or have explicit written permission to perform security testing.
                  I understand that all checks use non-destructive markers and consent is recorded with timestamp.
                </Label>
              </div>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Cancel
          </Button>
          <Button onClick={handleStartScan} className="gap-2" disabled={!consent}>
            <Play className="w-4 h-4" />
            Start Scan
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default ScanSetup;
