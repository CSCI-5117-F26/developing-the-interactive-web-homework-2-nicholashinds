<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed Tasks | To-Do List</title>
</svelte:head>

<h1>Completed tasks</h1>

{#if data.todos.length === 0}
	<p>No completed tasks yet</p>
{:else}
	<ul class="list-disc pl-5" role="list">
		{#each data.todos as todo (todo.id)}
			<li class="truncate">
				<a class="underline" href={`/todo/${todo.id}`}><s>{todo.text}</s></a>
			</li>
		{/each}
	</ul>
{/if}

<a href="/todos">Active tasks</a>
<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
