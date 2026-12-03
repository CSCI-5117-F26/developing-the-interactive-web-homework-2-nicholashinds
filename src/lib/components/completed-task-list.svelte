<script lang="ts">
	let { todos }: { todos: { id: string; text: string }[] } = $props();
</script>

{#if todos.length === 0}
	<p>No completed tasks yet</p>
{:else}
	<ul class="list-disc pl-5" role="list">
		{#each todos as todo (todo.id)}
			<li class="truncate">
				<a class="underline" href={`/todo/${todo.id}`}><s>{todo.text}</s></a>
			</li>
		{/each}
	</ul>
{/if}
