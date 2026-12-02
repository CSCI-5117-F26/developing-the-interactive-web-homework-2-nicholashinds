<script lang="ts">
	import LoginForm from '#lib/components/login-form.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign in | To-Do List</title>
</svelte:head>

<div class="login-page">
	{#key data.signUp}
		<LoginForm signUp={data.signUp} />
	{/key}
</div>

<style>
	.login-page {
		display: grid;
		place-items: center;
		min-height: calc(100dvh - 2rem);
	}
</style>
