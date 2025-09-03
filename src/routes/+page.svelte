<script lang="ts">
  import { ArrowRight, CheckCircle, Users, FileText, BarChart3, Zap } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  
  const features = [
    {
      icon: FileText,
      title: 'Rich Text Editor',
      description: 'Powerful WYSIWYG editor with TipTap integration for professional document creation.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration tools to work together seamlessly on projects.'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics to track productivity and team performance.'
    },
    {
      icon: Zap,
      title: 'Modern UI/UX',
      description: 'Beautiful, responsive interface built with SvelteKit and Tailwind CSS.'
    }
  ];
  
  const stats = [
    { label: 'Active Users', value: '1,247' },
    { label: 'Projects Created', value: '89' },
    { label: 'Documents', value: '342' },
    { label: 'Team Members', value: '156' }
  ];
</script>

<svelte:head>
  <title>DocuFlow - Modern Document Management</title>
  <meta name="description" content="A sophisticated document management platform built with SvelteKit, TypeScript, and modern web technologies." />
</svelte:head>

<!-- Hero Section -->
<section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
    <div class="text-center">
      <h1 class="text-4xl md:text-6xl font-bold mb-6">
        Modern Document Management
      </h1>
      <p class="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
        Built with SvelteKit, TypeScript, and cutting-edge web technologies. 
        Showcasing advanced frontend development skills and modern UI/UX patterns.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          on:click={() => goto('/dashboard')}
          class="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
        >
          <span>Explore Dashboard</span>
          <ArrowRight class="w-5 h-5" />
        </button>
        <button 
          on:click={() => goto('/editor')}
          class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
        >
          Try the Editor
        </button>
      </div>
    </div>
  </div>
</section>

<!-- Stats Section -->
<section class="bg-white py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      {#each stats as stat}
        <div class="text-center">
          <div class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
          <div class="text-gray-600">{stat.label}</div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Features Section -->
<section class="bg-gray-50 py-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Advanced Features
      </h2>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Demonstrating complex frontend patterns, state management, and modern web development practices.
      </p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {#each features as feature}
        <div class="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
            <svelte:component this={feature.icon} class="w-6 h-6 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
          <p class="text-gray-600">{feature.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Tech Stack Section -->
<section class="bg-white py-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Technology Stack
      </h2>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Built with modern, production-ready technologies and best practices.
      </p>
    </div>
    
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
      {#each [
        { name: 'SvelteKit', description: 'Full-stack framework' },
        { name: 'TypeScript', description: 'Type-safe development' },
        { name: 'Tailwind CSS', description: 'Utility-first styling' },
        { name: 'TipTap', description: 'Rich text editor' },
        { name: 'Lucide Icons', description: 'Beautiful icons' },
        { name: 'Vite', description: 'Fast build tool' }
      ] as tech}
        <div class="text-center">
          <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <CheckCircle class="w-8 h-8 text-green-500" />
          </div>
          <h3 class="font-semibold text-gray-900 mb-1">{tech.name}</h3>
          <p class="text-sm text-gray-600">{tech.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="bg-primary-600 py-16">
  <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
      Ready to Explore?
    </h2>
    <p class="text-xl text-primary-100 mb-8">
      Experience the full application with dashboard, editor, and analytics features.
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <button 
        on:click={() => goto('/dashboard')}
        class="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
      >
        View Dashboard
      </button>
      <button 
        on:click={() => goto('/analytics')}
        class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
      >
        See Analytics
      </button>
    </div>
  </div>
</section>
