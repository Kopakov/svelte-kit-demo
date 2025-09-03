<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';
	import Navigation from '$lib/components/Navigation.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import { page } from '$app/stores';
	
	$: isDashboard = $page.url.pathname.startsWith('/dashboard');
	$: isEditor = $page.url.pathname.startsWith('/editor');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<Navigation />
	
	<div class="flex">
		{#if isDashboard || isEditor}
			<Sidebar />
		{/if}
		
		<main class="flex-1 {isDashboard || isEditor ? 'ml-64' : ''}">
			<slot />
		</main>
	</div>
</div>
