<script lang="ts">
  import { 
    TrendingUp, 
    Users, 
    FileText, 
    Folder,
    Activity,
    Calendar,
    Download,
    Filter
  } from 'lucide-svelte';
  import { mockAnalytics, mockProjects } from '$lib/data/mockData.js';
  
  const analytics = mockAnalytics;
  
  // Mock chart data
  const monthlyData = [
    { month: 'Jan', users: 1200, projects: 75, documents: 280 },
    { month: 'Feb', users: 1250, projects: 82, documents: 310 },
    { month: 'Mar', users: 1300, projects: 89, documents: 342 },
    { month: 'Apr', users: 1350, projects: 95, documents: 375 },
    { month: 'May', users: 1400, projects: 102, documents: 410 },
    { month: 'Jun', users: 1450, projects: 108, documents: 445 }
  ];
  
  const topProjects = analytics.topProjects;
  const recentActivity = analytics.recentActivity;
  
  function getActivityIcon(type: string) {
    switch (type) {
      case 'document_created': return FileText;
      case 'document_updated': return FileText;
      case 'project_created': return Folder;
      case 'user_joined': return Users;
      default: return Activity;
    }
  }
  
  function getActivityColor(type: string) {
    switch (type) {
      case 'document_created': return 'text-green-600 bg-green-100';
      case 'document_updated': return 'text-blue-600 bg-blue-100';
      case 'project_created': return 'text-purple-600 bg-purple-100';
      case 'user_joined': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  }
</script>

<div class="p-6">
  <!-- Header -->
  <div class="mb-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Analytics</h1>
        <p class="text-gray-600 mt-2">Track your team's productivity and engagement</p>
      </div>
      <div class="flex items-center space-x-3">
        <button class="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
          <Filter class="w-4 h-4" />
          <span>Filter</span>
        </button>
        <button class="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          <Download class="w-4 h-4" />
          <span>Export</span>
        </button>
      </div>
    </div>
  </div>
  
  <!-- Key Metrics -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <div class="bg-white rounded-lg border border-gray-200 p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-medium text-gray-600">Total Users</p>
          <p class="text-2xl font-bold text-gray-900 mt-1">{analytics.totalUsers.toLocaleString()}</p>
        </div>
        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <Users class="w-6 h-6 text-blue-600" />
        </div>
      </div>
      <div class="mt-4 flex items-center">
        <span class="text-sm font-medium text-green-600">+{analytics.monthlyGrowth.users}%</span>
        <span class="text-sm text-gray-500 ml-2">from last month</span>
      </div>
    </div>
    
    <div class="bg-white rounded-lg border border-gray-200 p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-medium text-gray-600">Active Projects</p>
          <p class="text-2xl font-bold text-gray-900 mt-1">{analytics.totalProjects}</p>
        </div>
        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
          <Folder class="w-6 h-6 text-green-600" />
        </div>
      </div>
      <div class="mt-4 flex items-center">
        <span class="text-sm font-medium text-green-600">+{analytics.monthlyGrowth.projects}%</span>
        <span class="text-sm text-gray-500 ml-2">from last month</span>
      </div>
    </div>
    
    <div class="bg-white rounded-lg border border-gray-200 p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-medium text-gray-600">Documents Created</p>
          <p class="text-2xl font-bold text-gray-900 mt-1">{analytics.totalDocuments}</p>
        </div>
        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
          <FileText class="w-6 h-6 text-purple-600" />
        </div>
      </div>
      <div class="mt-4 flex items-center">
        <span class="text-sm font-medium text-green-600">+{analytics.monthlyGrowth.documents}%</span>
        <span class="text-sm text-gray-500 ml-2">from last month</span>
      </div>
    </div>
    
    <div class="bg-white rounded-lg border border-gray-200 p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm font-medium text-gray-600">Active Users</p>
          <p class="text-2xl font-bold text-gray-900 mt-1">{analytics.activeUsers}</p>
        </div>
        <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
          <Activity class="w-6 h-6 text-orange-600" />
        </div>
      </div>
      <div class="mt-4 flex items-center">
        <span class="text-sm font-medium text-green-600">+12.3%</span>
        <span class="text-sm text-gray-500 ml-2">from last month</span>
      </div>
    </div>
  </div>
  
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Growth Chart -->
    <div class="lg:col-span-2">
      <div class="bg-white rounded-lg border border-gray-200">
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-semibold text-gray-900">Growth Over Time</h2>
            <div class="flex items-center space-x-2">
              <button class="px-3 py-1 text-sm font-medium text-primary-600 bg-primary-100 rounded-lg">
                6M
              </button>
              <button class="px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                1Y
              </button>
            </div>
          </div>
        </div>
        <div class="p-6">
          <!-- Simple bar chart representation -->
          <div class="space-y-4">
            {#each monthlyData as data}
              <div class="flex items-center space-x-4">
                <div class="w-12 text-sm text-gray-600">{data.month}</div>
                <div class="flex-1 space-y-2">
                  <div class="flex items-center space-x-2">
                    <div class="w-16 text-xs text-gray-500">Users</div>
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: {(data.users / 1500) * 100}%"
                      ></div>
                    </div>
                    <div class="w-12 text-xs text-gray-600 text-right">{data.users}</div>
                  </div>
                  <div class="flex items-center space-x-2">
                    <div class="w-16 text-xs text-gray-500">Projects</div>
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        class="bg-green-500 h-2 rounded-full"
                        style="width: {(data.projects / 120) * 100}%"
                      ></div>
                    </div>
                    <div class="w-12 text-xs text-gray-600 text-right">{data.projects}</div>
                  </div>
                  <div class="flex items-center space-x-2">
                    <div class="w-16 text-xs text-gray-500">Docs</div>
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: {(data.documents / 500) * 100}%"
                      ></div>
                    </div>
                    <div class="w-12 text-xs text-gray-600 text-right">{data.documents}</div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>
    
    <!-- Top Projects -->
    <div>
      <div class="bg-white rounded-lg border border-gray-200">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Top Projects</h2>
        </div>
        <div class="p-6 space-y-4">
          {#each topProjects as project}
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Folder class="w-5 h-5 text-primary-600" />
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-gray-900 truncate">{project.name}</h3>
                <div class="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                  <span>{project.documents} docs</span>
                  <span>{project.collaborators} collaborators</span>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
  
  <!-- Recent Activity -->
  <div class="mt-6">
    <div class="bg-white rounded-lg border border-gray-200">
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <button class="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View all
          </button>
        </div>
      </div>
      <div class="divide-y divide-gray-200">
        {#each recentActivity as activity}
          <div class="p-6 hover:bg-gray-50 transition-colors">
            <div class="flex items-start space-x-3">
              <div class="w-8 h-8 {getActivityColor(activity.type)} rounded-lg flex items-center justify-center flex-shrink-0">
                <svelte:component this={getActivityIcon(activity.type)} class="w-4 h-4" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900">
                  <span class="font-medium">{activity.user.name}</span>
                  {activity.type === 'document_created' && ' created a new document'}
                  {activity.type === 'document_updated' && ' updated a document'}
                  {activity.type === 'project_created' && ' created a new project'}
                  {activity.type === 'user_joined' && ' joined a project'}
                </p>
                <p class="text-sm text-gray-600 mt-1">{activity.target}</p>
                <p class="text-xs text-gray-400 mt-1">
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
