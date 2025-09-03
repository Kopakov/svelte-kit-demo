<script lang="ts">
  import { 
    FileText, 
    Folder, 
    Users, 
    TrendingUp, 
    Clock, 
    Star,
    Plus,
    MoreHorizontal
  } from 'lucide-svelte';
  import { mockDashboardStats, mockProjects, mockDocuments, mockAnalytics } from '$lib/data/mockData.js';
  
  const stats = [
    {
      name: 'Total Projects',
      value: mockDashboardStats.totalProjects,
      change: '+12%',
      changeType: 'positive',
      icon: Folder
    },
    {
      name: 'Active Projects',
      value: mockDashboardStats.activeProjects,
      change: '+8%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'Documents',
      value: mockDashboardStats.totalDocuments,
      change: '+23%',
      changeType: 'positive',
      icon: FileText
    },
    {
      name: 'Collaborators',
      value: mockDashboardStats.collaborators,
      change: '+5%',
      changeType: 'positive',
      icon: Users
    }
  ];
  
  const recentDocuments = mockDocuments.slice(0, 5);
  const activeProjects = mockProjects.filter(p => p.status === 'active');
</script>

<div class="p-6">
  <!-- Header -->
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
    <p class="text-gray-600 mt-2">Welcome back! Here's what's happening with your projects.</p>
  </div>
  
  <!-- Stats Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {#each stats as stat}
      <div class="bg-white rounded-lg border border-gray-200 p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">{stat.name}</p>
            <p class="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </div>
          <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <svelte:component this={stat.icon} class="w-6 h-6 text-primary-600" />
          </div>
        </div>
        <div class="mt-4 flex items-center">
          <span class="text-sm font-medium text-green-600">{stat.change}</span>
          <span class="text-sm text-gray-500 ml-2">from last month</span>
        </div>
      </div>
    {/each}
  </div>
  
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Recent Documents -->
    <div class="lg:col-span-2">
      <div class="bg-white rounded-lg border border-gray-200">
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-semibold text-gray-900">Recent Documents</h2>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all
            </button>
          </div>
        </div>
        <div class="divide-y divide-gray-200">
          {#each recentDocuments as document}
            <div class="p-6 hover:bg-gray-50 transition-colors">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-sm font-medium text-gray-900">{document.title}</h3>
                  <p class="text-sm text-gray-600 mt-1">
                    {document.content.substring(0, 100)}...
                  </p>
                  <div class="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                    <span class="flex items-center">
                      <Clock class="w-3 h-3 mr-1" />
                      {new Date(document.updatedAt).toLocaleDateString()}
                    </span>
                    <span>{document.wordCount} words</span>
                    <span class="px-2 py-1 bg-gray-100 rounded-full">
                      {document.status}
                    </span>
                  </div>
                </div>
                <button class="p-1 hover:bg-gray-100 rounded">
                  <MoreHorizontal class="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
    
    <!-- Active Projects -->
    <div>
      <div class="bg-white rounded-lg border border-gray-200">
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-semibold text-gray-900">Active Projects</h2>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          {#each activeProjects as project}
            <div class="flex items-start space-x-3">
              <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Folder class="w-5 h-5 text-primary-600" />
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-gray-900 truncate">{project.name}</h3>
                <p class="text-xs text-gray-600 mt-1">{project.collaborators.length} collaborators</p>
                <div class="mt-2">
                  <div class="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      class="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style="width: {project.progress}%"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
      
      <!-- Quick Actions -->
      <div class="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div class="space-y-3">
          <button class="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <Plus class="w-4 h-4 text-primary-600" />
            </div>
            <span class="text-sm font-medium text-gray-900">Create new document</span>
          </button>
          <button class="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <Folder class="w-4 h-4 text-green-600" />
            </div>
            <span class="text-sm font-medium text-gray-900">Start new project</span>
          </button>
          <button class="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users class="w-4 h-4 text-blue-600" />
            </div>
            <span class="text-sm font-medium text-gray-900">Invite team member</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
