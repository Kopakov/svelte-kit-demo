<script lang="ts">
  import { onMount } from 'svelte';
  import { Save, Eye, Share, MoreHorizontal, FileText, Clock, User } from 'lucide-svelte';
  import RichTextEditor from '$lib/components/RichTextEditor.svelte';
  import { mockDocuments, mockUsers } from '$lib/data/mockData.js';
  
  let documentTitle = 'Untitled Document';
  let documentContent = '';
  let isSaving = false;
  let showPreview = false;
  let wordCount = 0;
  let readingTime = 0;
  
  // Mock document data
  const currentDocument = mockDocuments[0];
  const currentUser = mockUsers[0];
  
  onMount(() => {
    documentTitle = currentDocument.title;
    documentContent = currentDocument.content;
    updateStats();
  });
  
  function updateStats() {
    // Simple word count calculation
    const text = documentContent.replace(/<[^>]*>/g, ''); // Remove HTML tags
    wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;
    readingTime = Math.ceil(wordCount / 200); // Average reading speed
  }
  
  function handleContentChange() {
    updateStats();
  }
  
  async function saveDocument() {
    isSaving = true;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    isSaving = false;
    // Show success message (in a real app, you'd use a toast notification)
    console.log('Document saved successfully');
  }
  
  function togglePreview() {
    showPreview = !showPreview;
  }
  
  function shareDocument() {
    // In a real app, this would open a share modal
    console.log('Share document');
  }
</script>

<div class="h-[calc(100vh-4rem)] flex flex-col">
  <!-- Editor Header -->
  <div class="bg-white border-b border-gray-200 px-6 py-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <div class="flex items-center space-x-2">
          <FileText class="w-5 h-5 text-gray-400" />
          <input
            bind:value={documentTitle}
            class="text-xl font-semibold text-gray-900 bg-transparent border-none outline-none focus:ring-0"
            placeholder="Document title..."
          />
        </div>
        <div class="flex items-center space-x-4 text-sm text-gray-500">
          <span class="flex items-center">
            <User class="w-4 h-4 mr-1" />
            {currentUser.name}
          </span>
          <span class="flex items-center">
            <Clock class="w-4 h-4 mr-1" />
            {readingTime} min read
          </span>
          <span>{wordCount} words</span>
        </div>
      </div>
      
      <div class="flex items-center space-x-2">
        <button
          on:click={togglePreview}
          class="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Eye class="w-4 h-4" />
          <span>{showPreview ? 'Edit' : 'Preview'}</span>
        </button>
        
        <button
          on:click={shareDocument}
          class="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Share class="w-4 h-4" />
          <span>Share</span>
        </button>
        
        <button
          on:click={saveDocument}
          disabled={isSaving}
          class="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Save class="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save'}</span>
        </button>
        
        <button class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
          <MoreHorizontal class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
  
  <!-- Editor Content -->
  <div class="flex-1 overflow-hidden">
    {#if showPreview}
      <!-- Preview Mode -->
      <div class="h-full overflow-y-auto p-8">
        <div class="max-w-4xl mx-auto">
          <h1 class="text-3xl font-bold text-gray-900 mb-6">{documentTitle}</h1>
          <div class="prose prose-lg max-w-none">
            {@html documentContent}
          </div>
        </div>
      </div>
    {:else}
      <!-- Edit Mode -->
      <div class="h-full p-6">
        <div class="max-w-4xl mx-auto">
          <RichTextEditor 
            bind:content={documentContent}
            placeholder="Start writing your document..."
            on:contentChange={handleContentChange}
          />
        </div>
      </div>
    {/if}
  </div>
  
  <!-- Editor Footer -->
  <div class="bg-white border-t border-gray-200 px-6 py-3">
    <div class="flex items-center justify-between text-sm text-gray-500">
      <div class="flex items-center space-x-4">
        <span>Last saved: {new Date().toLocaleTimeString()}</span>
        <span>Version: {currentDocument.version}</span>
      </div>
      <div class="flex items-center space-x-4">
        <span>{wordCount} words</span>
        <span>{readingTime} min read</span>
        <span class="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
          {currentDocument.status}
        </span>
      </div>
    </div>
  </div>
</div>
