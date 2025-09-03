import type { User, Project, Document, Analytics, DashboardStats, Notification } from '../types/index.js';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'admin',
    createdAt: '2024-01-15T10:00:00Z',
    lastActive: '2024-01-20T14:30:00Z'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'editor',
    createdAt: '2024-01-16T09:15:00Z',
    lastActive: '2024-01-20T16:45:00Z'
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'editor',
    createdAt: '2024-01-17T11:20:00Z',
    lastActive: '2024-01-20T12:15:00Z'
  },
  {
    id: '4',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'viewer',
    createdAt: '2024-01-18T14:45:00Z',
    lastActive: '2024-01-20T10:30:00Z'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Product Documentation',
    description: 'Comprehensive documentation for our new product launch including user guides, API references, and troubleshooting guides.',
    status: 'active',
    owner: mockUsers[0],
    collaborators: [mockUsers[1], mockUsers[2]],
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z',
    progress: 75,
    tags: ['documentation', 'product', 'launch']
  },
  {
    id: '2',
    name: 'Marketing Campaign 2024',
    description: 'Content strategy and copy for Q1 marketing campaigns across all channels.',
    status: 'active',
    owner: mockUsers[1],
    collaborators: [mockUsers[0], mockUsers[3]],
    createdAt: '2024-01-12T10:15:00Z',
    updatedAt: '2024-01-19T11:20:00Z',
    progress: 60,
    tags: ['marketing', 'campaign', 'content']
  },
  {
    id: '3',
    name: 'Technical Specifications',
    description: 'Detailed technical specifications for the upcoming platform architecture changes.',
    status: 'draft',
    owner: mockUsers[2],
    collaborators: [mockUsers[0]],
    createdAt: '2024-01-15T13:45:00Z',
    updatedAt: '2024-01-18T16:00:00Z',
    progress: 30,
    tags: ['technical', 'architecture', 'specifications']
  },
  {
    id: '4',
    name: 'User Research Findings',
    description: 'Analysis and insights from recent user research sessions and usability testing.',
    status: 'archived',
    owner: mockUsers[3],
    collaborators: [mockUsers[1]],
    createdAt: '2023-12-20T09:30:00Z',
    updatedAt: '2024-01-05T14:15:00Z',
    progress: 100,
    tags: ['research', 'user-experience', 'insights']
  }
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Getting Started Guide',
    content: '# Getting Started\n\nWelcome to our platform! This guide will help you get up and running quickly.\n\n## Prerequisites\n\n- Basic understanding of web development\n- Node.js installed on your system\n- Git for version control\n\n## Installation\n\n1. Clone the repository\n2. Install dependencies\n3. Configure environment variables\n4. Start the development server\n\n## Next Steps\n\nOnce you have everything set up, you can start building amazing applications!',
    projectId: '1',
    author: mockUsers[0],
    status: 'published',
    createdAt: '2024-01-10T08:30:00Z',
    updatedAt: '2024-01-15T12:00:00Z',
    wordCount: 156,
    readingTime: 1,
    version: 3
  },
  {
    id: '2',
    title: 'API Reference',
    content: '# API Reference\n\nOur REST API provides programmatic access to all platform features.\n\n## Authentication\n\nAll API requests require authentication using Bearer tokens.\n\n```javascript\nconst response = await fetch(\'/api/users\', {\n  headers: {\n    \'Authorization\': `Bearer ${token}`,\n    \'Content-Type\': \'application/json\'\n  }\n});\n```\n\n## Endpoints\n\n### Users\n- `GET /api/users` - List all users\n- `POST /api/users` - Create a new user\n- `GET /api/users/:id` - Get user details',
    projectId: '1',
    author: mockUsers[1],
    status: 'review',
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-18T14:30:00Z',
    wordCount: 89,
    readingTime: 1,
    version: 2
  },
  {
    id: '3',
    title: 'Q1 Campaign Strategy',
    content: '# Q1 Campaign Strategy\n\n## Overview\n\nOur Q1 marketing campaign focuses on user acquisition and brand awareness.\n\n## Target Audience\n\n- Tech-savvy professionals\n- Small to medium businesses\n- Developers and designers\n\n## Key Messages\n\n1. **Simplicity**: Easy to use and implement\n2. **Performance**: Fast and reliable\n3. **Scalability**: Grows with your business\n\n## Channels\n\n- Social media advertising\n- Content marketing\n- Email campaigns\n- Webinars and events',
    projectId: '2',
    author: mockUsers[1],
    status: 'draft',
    createdAt: '2024-01-12T11:00:00Z',
    updatedAt: '2024-01-19T16:45:00Z',
    wordCount: 78,
    readingTime: 1,
    version: 1
  }
];

export const mockAnalytics: Analytics = {
  totalUsers: 1247,
  totalProjects: 89,
  totalDocuments: 342,
  activeUsers: 156,
  monthlyGrowth: {
    users: 12.5,
    projects: 8.3,
    documents: 15.7
  },
  topProjects: [
    { id: '1', name: 'Product Documentation', documents: 12, collaborators: 3 },
    { id: '2', name: 'Marketing Campaign 2024', documents: 8, collaborators: 3 },
    { id: '3', name: 'Technical Specifications', documents: 5, collaborators: 2 }
  ],
  recentActivity: [
    {
      id: '1',
      type: 'document_created',
      user: mockUsers[0],
      target: 'API Reference',
      timestamp: '2024-01-20T16:30:00Z'
    },
    {
      id: '2',
      type: 'project_created',
      user: mockUsers[2],
      target: 'Technical Specifications',
      timestamp: '2024-01-20T15:15:00Z'
    },
    {
      id: '3',
      type: 'document_updated',
      user: mockUsers[1],
      target: 'Q1 Campaign Strategy',
      timestamp: '2024-01-20T14:45:00Z'
    },
    {
      id: '4',
      type: 'user_joined',
      user: mockUsers[3],
      target: 'Marketing Campaign 2024',
      timestamp: '2024-01-20T13:20:00Z'
    }
  ]
};

export const mockDashboardStats: DashboardStats = {
  totalProjects: 89,
  activeProjects: 67,
  totalDocuments: 342,
  recentDocuments: 23,
  collaborators: 156,
  storageUsed: 2.4,
  storageLimit: 10.0
};

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'info',
    title: 'New collaborator added',
    message: 'Sarah Chen has been added to the Product Documentation project.',
    timestamp: '2024-01-20T16:30:00Z',
    read: false,
    actionUrl: '/projects/1'
  },
  {
    id: '2',
    type: 'success',
    title: 'Document published',
    message: 'Your "Getting Started Guide" has been successfully published.',
    timestamp: '2024-01-20T15:45:00Z',
    read: false,
    actionUrl: '/documents/1'
  },
  {
    id: '3',
    type: 'warning',
    title: 'Storage limit warning',
    message: 'You are using 80% of your storage quota. Consider upgrading your plan.',
    timestamp: '2024-01-20T14:20:00Z',
    read: true
  },
  {
    id: '4',
    type: 'error',
    title: 'Sync failed',
    message: 'Failed to sync document "API Reference" to the cloud.',
    timestamp: '2024-01-20T13:10:00Z',
    read: true,
    actionUrl: '/documents/2'
  }
];
