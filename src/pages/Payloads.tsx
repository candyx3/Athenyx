import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockPayloads } from "@/lib/mockData";
import { Upload, Eye, Plus, Download } from "lucide-react";
import { toast } from "sonner";

const Payloads = () => {
  const handleUpload = () => {
    toast.success("Payload file uploaded successfully");
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Payload Management</h1>
            <p className="text-muted-foreground">Upload and manage security test payloads (stored locally only)</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Upload className="w-4 h-4" />
              Upload Payloads
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create New
            </Button>
          </div>
        </div>

        {/* Info Card */}
        <Card className="p-4 bg-info/10 border-info/30">
          <p className="text-sm text-info-foreground">
            <strong>Local Storage:</strong> All payloads are stored locally in your browser.
            No payload data is transmitted to external servers. Supported formats: JSON, CSV, TXT
          </p>
        </Card>

        {/* Payloads List */}
        <div className="grid md:grid-cols-2 gap-4">
          {mockPayloads.map((payload) => (
            <Card key={payload.id} className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{payload.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                      {payload.type.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      v{payload.version}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {payload.tags.map((tag) => (
                      <Badge key={tag} className="text-xs bg-accent/10 text-accent border-accent/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 rounded p-3 font-mono text-xs space-y-1">
                <p className="text-muted-foreground mb-2">Preview ({payload.payloads.length} payloads):</p>
                {payload.payloads.slice(0, 3).map((p, index) => (
                  <div key={index} className="text-foreground truncate">
                    {p}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Created: {new Date(payload.created_at).toLocaleDateString()}</span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="gap-1">
                    <Eye className="w-3 h-3" />
                    View All
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1" onClick={() => toast.success("Downloaded")}>
                    <Download className="w-3 h-3" />
                    Export
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Payloads;
