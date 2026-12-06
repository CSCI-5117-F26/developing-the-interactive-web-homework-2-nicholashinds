<script lang="ts">
	let { todos }: { todos: { id: string; text: string; categoryName: string }[] } = $props();
</script>

{#if todos.length === 0}
	<p>No completed tasks yet</p>
{:else}
	<ul class="list-disc pl-5" role="list">
		{#each todos as todo (todo.id)}
			<li class="truncate">
				<a class="block truncate underline" href={`/todo/${todo.id}`}><s>{todo.text}</s></a>
				<span class="block truncate text-xs text-muted-foreground">{todo.categoryName}</span>
			</li>
		{/each}
	</ul>
{/if}
