<script lang="ts">
	import { unassigned } from '#lib/categories.ts';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	let {
		todos,
		message,
		categoryName = unassigned.name
	}: {
		todos: { id: string; text: string; categoryName: string }[];
		message?: string;
		categoryName?: string;
	} = $props();
</script>

<form method="POST" action="?/create" class="grid justify-items-start gap-2">
	<label for="task-text">New task in {categoryName}</label>
	<Input id="task-text" name="text" type="text" required />
	<Button type="submit">Add task</Button>
</form>

{#if message}
	<p role="alert">{message}</p>
{/if}
{#if todos.length === 0}
	<p>No active tasks yet</p>
{:else}
	<ul class="list-disc pl-5" role="list">
		{#each todos as todo (todo.id)}
			<li>
				<form method="POST" action="?/complete" class="flex items-center gap-2">
					<div class="grid min-w-0 flex-1">
						<a class="truncate underline" href={`/todo/${todo.id}`}>{todo.text}</a>
						<span class="truncate text-xs text-muted-foreground">{todo.categoryName}</span>
					</div>
					<input type="hidden" name="id" value={todo.id} />
					<Button size="sm" variant="secondary" type="submit">Mark done</Button>
				</form>
			</li>
		{/each}
	</ul>
{/if}
