<script lang="ts">
	import LoginForm from '#lib/components/login-form.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign in | To-Do List</title>
</svelte:head>

<div class="login-page">
	<LoginForm signInError={form?.signInError ?? data.signInError} />
</div>

<style>
	.login-page {
		display: grid;
		place-items: center;
		min-height: calc(100dvh - 2rem);
	}
</style>
