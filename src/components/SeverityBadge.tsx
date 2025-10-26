import { Badge } from "@/components/ui/badge";
import { Severity } from "@/types/scanner";
import { cn } from "@/lib/utils";

interface SeverityBadgeProps {
  severity: Severity;
  className?: string;
}

export const SeverityBadge = ({ severity, className }: SeverityBadgeProps) => {
  const variants: Record<Severity, string> = {
    critical: "bg-destructive/10 text-destructive border-destructive/30",
    high: "bg-warning/10 text-warning border-warning/30",
    medium: "bg-info/10 text-info border-info/30",
    low: "bg-accent/10 text-accent border-accent/30",
    info: "bg-muted text-muted-foreground border-border",
  };

  return (
    <Badge variant="outline" className={cn(variants[severity], "font-mono text-xs", className)}>
      {severity.toUpperCase()}
    </Badge>
  );
};
