<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | To-Do List</title>
</svelte:head>

{#if page.status === 404}
	<h1>404: Page not found</h1>
{:else}
	<h1>Something went wrong</h1>
{/if}

<a href="/todos">Back to active tasks</a>
