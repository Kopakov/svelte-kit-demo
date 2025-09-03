<script lang="ts">
  import { 
    LayoutDashboard, 
    FileText, 
    Users, 
    BarChart3, 
    Settings, 
    Plus,
    Folder,
    Clock,
    Star
  } from 'lucide-svelte';
  import { page } from '$app/stores';
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Documents', href: '/documents', icon: FileText },
    { name: 'Projects', href: '/projects', icon: Folder },
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings }
  ];
  
  const recentProjects = [
    { name: 'Product Documentation', href: '/projects/1' },
    { name: 'Marketing Campaign 2024', href: '/projects/2' },
    { name: 'Technical Specifications', href: '/projects/3' }
  ];
  
  $: currentPath = $page.url.pathname;
</script>

<aside class="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 overflow-y-auto">
  <div class="p-4">
    <!-- Quick Actions -->
    <div class="mb-6">
      <button class="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
        <Plus class="w-4 h-4" />
        <span>New Document</span>
      </button>
    </div>
    
    <!-- Main Navigation -->
    <nav class="space-y-1">
      {#each navigation as item}
        <a
          href={item.href}
          class="flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors
            {currentPath === item.href 
              ? 'bg-primary-100 text-primary-700' 
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}"
        >
          <svelte:component this={item.icon} class="w-5 h-5" />
          <span>{item.name}</span>
        </a>
      {/each}
    </nav>
    
    <!-- Recent Projects -->
    <div class="mt-8">
      <div class="flex items-center space-x-2 mb-3">
        <Clock class="w-4 h-4 text-gray-400" />
        <h3 class="text-sm font-medium text-gray-900">Recent Projects</h3>
      </div>
      <div class="space-y-1">
        {#each recentProjects as project}
          <a
            href={project.href}
            class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
          >
            <Folder class="w-4 h-4" />
            <span class="truncate">{project.name}</span>
          </a>
        {/each}
      </div>
    </div>
    
    <!-- Favorites -->
    <div class="mt-6">
      <div class="flex items-center space-x-2 mb-3">
        <Star class="w-4 h-4 text-gray-400" />
        <h3 class="text-sm font-medium text-gray-900">Favorites</h3>
      </div>
      <div class="space-y-1">
        <a
          href="/documents/1"
          class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
        >
          <FileText class="w-4 h-4" />
          <span class="truncate">Getting Started Guide</span>
        </a>
        <a
          href="/documents/2"
          class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
        >
          <FileText class="w-4 h-4" />
          <span class="truncate">API Reference</span>
        </a>
      </div>
    </div>
  </div>
</aside>
