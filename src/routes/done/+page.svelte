<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List - Completed Tasks</title>
</svelte:head>

<main class="section">
	<div class="container is-max-tablet">
		<h1 class="title">Completed tasks</h1>

		<div class="content">
			{#if data.todos.length === 0}
				<p>No completed tasks yet.</p>
			{:else}
				<ul>
					{#each data.todos as todo (todo.id)}
						<li><div class="task-preview"><s>{todo.text}</s></div></li>
					{/each}
				</ul>
			{/if}
		</div>

		<p class="block"><a href="/todos">Active tasks</a></p>

		<form method="POST" action="/todos?/logout">
			<button class="button is-light" type="submit">Log out</button>
		</form>
	</div>
</main>

<style>
	.task-preview {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
