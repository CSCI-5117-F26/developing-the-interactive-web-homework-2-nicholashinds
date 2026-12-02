<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>

<form method="POST" action="?/create" class="grid justify-items-start gap-2">
	<label for="task-text">New task</label>
	<Input id="task-text" name="text" type="text" required />
	<Button type="submit">Add task</Button>
</form>

{#if form?.message}
	<p role="alert">{form.message}</p>
{/if}
{#if data.todos.length === 0}
	<p>No active tasks yet</p>
{:else}
	<ul class="list-disc pl-5" role="list">
		{#each data.todos as todo (todo.id)}
			<li>
				<form method="POST" action="?/complete" class="flex items-center gap-2">
					<a class="min-w-0 flex-1 truncate underline" href={`/todo/${todo.id}`}>{todo.text}</a>
					<input type="hidden" name="id" value={todo.id} />
					<Button size="sm" variant="secondary" type="submit">Mark done</Button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<a href="/done">Completed tasks</a>
<form method="POST" action="?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
