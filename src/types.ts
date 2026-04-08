export type ReportStatus = 'draft' | 'published' | 'shared-edit' | 'shared-view';

export interface Report {
  id: string;
  title: string;
  thumbnail?: string;
  creator: string;
  owner: string;
  updatedAt: string;
  status: ReportStatus;
  description?: string;
  tags?: string[];
  folderId?: string;
}

export interface Folder {
  id: string;
  name: string;
  count?: number;
}
