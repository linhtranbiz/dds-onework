export interface OdooHealth {
  configured: boolean;
  baseUrl: string;
  webUrl: string;
  db: string | null;
  reachable: boolean | null; // null when not yet implemented
  latencyMs: number | null;
  message?: string;
}

export interface OdooModuleInfo {
  code: string;
  nameVi: string;
  nameEn: string;
  url: string;
  category?: string;
}

export interface OdooPendingApproval {
  id: number;
  type: string;
  title: string;
  requestedBy?: string;
  requestedAt?: string;
  url?: string;
}

export interface OdooTask {
  id: number;
  title: string;
  project?: string;
  deadline?: string | null;
  url?: string;
}
