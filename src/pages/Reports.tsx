import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockReports } from "@/lib/mockData";
import { Download, FileText, Search, Filter } from "lucide-react";
import { toast } from "sonner";

const Reports = () => {
  const handleDownload = (format: string) => {
    toast.success(`Downloading ${format.toUpperCase()} report...`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports</h1>
            <p className="text-muted-foreground">Download and manage scan reports</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Search */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by target URL or date..." className="pl-10" />
          </div>
        </div>

        {/* Reports List */}
        <div className="space-y-3">
          {mockReports.map((report) => (
            <Card key={report.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <code className="text-sm font-medium">{report.target_url}</code>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span>Format: {report.format.toUpperCase()}</span>
                      <span>Size: {report.file_size}</span>
                      <span>Generated: {new Date(report.generated_at).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => handleDownload(report.format)}
                  >
                    <Download className="w-4 h-4" />
                    Download {report.format.toUpperCase()}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Download Raw Logs */}
        <Card className="p-6 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Raw Logs Archive</h3>
              <p className="text-sm text-muted-foreground">
                Download complete logs and raw data in ZIP format
              </p>
            </div>
            <Button variant="outline" className="gap-2" onClick={() => handleDownload("zip")}>
              <Download className="w-4 h-4" />
              Download ZIP
            </Button>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Reports;
