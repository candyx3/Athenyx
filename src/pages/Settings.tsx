import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { Save, Lock } from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const [throttle, setThrottle] = useState("100");
  const [timeout, setTimeout] = useState("30");
  const [workerPoolSize, setWorkerPoolSize] = useState("4");
  const [redactionEnabled, setRedactionEnabled] = useState(true);

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Configure scanner behavior and preferences</p>
        </div>

        {/* Scanner Options */}
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-semibold">Scanner Options</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="throttle">Request Throttle (ms)</Label>
              <Input
                id="throttle"
                type="number"
                value={throttle}
                onChange={(e) => setThrottle(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Delay between requests to avoid overwhelming target servers
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeout">Request Timeout (seconds)</Label>
              <Input
                id="timeout"
                type="number"
                value={timeout}
                onChange={(e) => setTimeout(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Maximum time to wait for a response before timing out
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="workers">Worker Pool Size</Label>
              <Input
                id="workers"
                type="number"
                value={workerPoolSize}
                onChange={(e) => setWorkerPoolSize(e.target.value)}
                min="1"
                max="8"
              />
              <p className="text-xs text-muted-foreground">
                Number of concurrent worker containers (1-8)
              </p>
            </div>

            <div className="flex items-center justify-between border rounded-lg p-4">
              <div className="space-y-1">
                <Label htmlFor="redaction">Enable Log Redaction</Label>
                <p className="text-xs text-muted-foreground">
                  Automatically redact sensitive data from logs
                </p>
              </div>
              <Switch
                id="redaction"
                checked={redactionEnabled}
                onCheckedChange={setRedactionEnabled}
              />
            </div>
          </div>
        </Card>


        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
