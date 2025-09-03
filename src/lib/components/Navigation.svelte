<script lang="ts">
  import { Bell, Search, User, Settings, LogOut } from 'lucide-svelte';
  import { mockUsers, mockNotifications } from '$lib/data/mockData.js';
  
  let showNotifications = false;
  let showUserMenu = false;
  
  const currentUser = mockUsers[0];
  const unreadNotifications = mockNotifications.filter(n => !n.read);
</script>

<nav class="bg-white border-b border-gray-200 px-4 py-3">
  <div class="flex items-center justify-between">
    <!-- Logo and Brand -->
    <div class="flex items-center space-x-4">
      <div class="flex items-center space-x-2">
        <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
          <span class="text-white font-bold text-sm">D</span>
        </div>
        <span class="text-xl font-semibold text-gray-900">DocuFlow</span>
      </div>
    </div>
    
    <!-- Search Bar -->
    <div class="flex-1 max-w-lg mx-8">
      <div class="relative">
        <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search projects, documents, or people..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>
    </div>
    
    <!-- Right Side Actions -->
    <div class="flex items-center space-x-4">
      <!-- Notifications -->
      <div class="relative">
        <button
          on:click={() => showNotifications = !showNotifications}
          class="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Bell class="w-5 h-5" />
          {#if unreadNotifications.length > 0}
            <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unreadNotifications.length}
            </span>
          {/if}
        </button>
        
        {#if showNotifications}
          <div class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div class="p-4 border-b border-gray-200">
              <h3 class="text-lg font-semibold text-gray-900">Notifications</h3>
            </div>
            <div class="max-h-96 overflow-y-auto">
              {#each mockNotifications as notification}
                <div class="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                  <div class="flex items-start space-x-3">
                    <div class="w-2 h-2 bg-{notification.type === 'error' ? 'red' : notification.type === 'warning' ? 'yellow' : notification.type === 'success' ? 'green' : 'blue'}-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-gray-900">{notification.title}</p>
                      <p class="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <p class="text-xs text-gray-400 mt-1">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
      
      <!-- User Menu -->
      <div class="relative">
        <button
          on:click={() => showUserMenu = !showUserMenu}
          class="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            class="w-8 h-8 rounded-full"
          />
          <span class="text-sm font-medium text-gray-700">{currentUser.name}</span>
        </button>
        
        {#if showUserMenu}
          <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div class="py-1">
              <a href="/profile" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                <User class="w-4 h-4 mr-3" />
                Profile
              </a>
              <a href="/settings" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                <Settings class="w-4 h-4 mr-3" />
                Settings
              </a>
              <hr class="my-1">
              <button class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                <LogOut class="w-4 h-4 mr-3" />
                Sign out
              </button>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</nav>
