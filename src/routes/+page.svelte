<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<main class="section">
	<h1 class="title">To-Do List</h1>
	{#if data.signInError || form?.signInError}
		<p class="notification is-warning" role="alert">Sign-in did not complete. Please try again.</p>
	{/if}
	<form method="POST">
		<button class="button is-primary" type="submit">Sign in with Vercel</button>
	</form>
</main>
