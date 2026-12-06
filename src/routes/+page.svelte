<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<div class="splash">
	<h1>To-Do List</h1>
	<form action="/login">
		<Button type="submit">Sign in</Button>
	</form>
</div>

<style>
	.splash {
		min-height: calc(100dvh - 14rem);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		text-align: center;
	}

	h1 {
		font-size: 1.25rem;
		font-weight: 600;
	}
</style>
