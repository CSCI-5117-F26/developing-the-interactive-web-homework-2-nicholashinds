<!-- Adapted from the login-01 block at https://shadcn-svelte.com/blocks/login -->
<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';

	let { signInError }: { signInError: string } = $props();
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title class="text-xl"><h1>Sign in to To-Do List</h1></Card.Title>
	</Card.Header>
	<Card.Content>
		<form method="POST">
			<Button type="submit" class="w-full">Sign in with Vercel</Button>
		</form>
		{#if signInError}
			<p class="text-sm text-destructive" role="alert">{signInError}</p>
		{/if}
	</Card.Content>
</Card.Root>
