import { Badge } from "@/components/ui/badge";
import { ScanStatus } from "@/types/scanner";
import { cn } from "@/lib/utils";
import { Clock, Play, StopCircle, CheckCircle, XCircle } from "lucide-react";

interface StatusBadgeProps {
  status: ScanStatus;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config: Record<ScanStatus, { color: string; icon: typeof Clock }> = {
    queued: { color: "bg-muted text-muted-foreground border-border", icon: Clock },
    running: { color: "bg-primary/10 text-primary border-primary/30", icon: Play },
    stopped: { color: "bg-warning/10 text-warning border-warning/30", icon: StopCircle },
    completed: { color: "bg-accent/10 text-accent border-accent/30", icon: CheckCircle },
    failed: { color: "bg-destructive/10 text-destructive border-destructive/30", icon: XCircle },
  };

  const Icon = config[status].icon;

  return (
    <Badge variant="outline" className={cn(config[status].color, "font-medium gap-1", className)}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};
