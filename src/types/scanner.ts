export type ScanStatus = 'queued' | 'running' | 'stopped' | 'completed' | 'failed';
export type ScanProfile = 'quick' | 'full' | 'custom';
export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export interface Plugin {
  id: string;
  name: string;
  version: string;
  destructive: boolean;
  required_privileges: string[];
  resource_limits: {
    memory: string;
    cpu: string;
    timeout: number;
  };
  description: string;
}

export interface Finding {
  id: string;
  plugin_id: string;
  plugin_name: string;
  severity: Severity;
  title: string;
  description: string;
  evidence: string;
  remediation: string;
  timestamp: string;
}

export interface Scan {
  id: string;
  target_url: string;
  profile: ScanProfile;
  status: ScanStatus;
  started_at: string;
  completed_at?: string;
  duration?: number;
  findings_count: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
  };
  plugins_enabled: string[];
  consent_given: boolean;
  consent_timestamp?: string;
}

export interface ScanLog {
  timestamp: string;
  plugin_id: string;
  level: 'info' | 'warn' | 'error';
  message: string;
}

export interface Report {
  id: string;
  scan_id: string;
  target_url: string;
  generated_at: string;
  format: 'html' | 'pdf' | 'json';
  file_size: string;
}

export interface Payload {
  id: string;
  name: string;
  type: string;
  version: string;
  payloads: string[];
  tags: string[];
  created_at: string;
}

export interface ScannerSettings {
  throttle_ms: number;
  request_timeout: number;
  worker_pool_size: number;
  enable_redaction: boolean;
}
