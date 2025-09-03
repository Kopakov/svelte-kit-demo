export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
  lastActive: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'archived' | 'draft';
  owner: User;
  collaborators: User[];
  createdAt: string;
  updatedAt: string;
  progress: number;
  tags: string[];
}

export interface Document {
  id: string;
  title: string;
  content: string;
  projectId: string;
  author: User;
  status: 'draft' | 'review' | 'published';
  createdAt: string;
  updatedAt: string;
  wordCount: number;
  readingTime: number;
  version: number;
}

export interface Analytics {
  totalUsers: number;
  totalProjects: number;
  totalDocuments: number;
  activeUsers: number;
  monthlyGrowth: {
    users: number;
    projects: number;
    documents: number;
  };
  topProjects: Array<{
    id: string;
    name: string;
    documents: number;
    collaborators: number;
  }>;
  recentActivity: Array<{
    id: string;
    type: 'document_created' | 'document_updated' | 'project_created' | 'user_joined';
    user: User;
    target: string;
    timestamp: string;
  }>;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  totalDocuments: number;
  recentDocuments: number;
  collaborators: number;
  storageUsed: number;
  storageLimit: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface SearchResult {
  id: string;
  type: 'project' | 'document' | 'user';
  title: string;
  description: string;
  url: string;
  relevance: number;
  metadata: Record<string, any>;
}
