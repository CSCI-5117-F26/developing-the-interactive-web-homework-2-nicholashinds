<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<main class="section">
	<!-- https://bulma.io/documentation/layout/container/ -->
	<div class="container is-max-tablet">
		<h1 class="title">To-Do List</h1>

		<form method="POST" action="?/create" class="block">
			<label class="label" for="task-text">New task</label>
			<div class="field has-addons">
				<div class="control is-expanded">
					<input class="input" id="task-text" name="text" type="text" required />
				</div>
				<div class="control">
					<button class="button is-primary" type="submit">Add task</button>
				</div>
			</div>
			{#if form?.message}
				<p class="help is-danger" role="alert">{form.message}</p>
			{/if}
		</form>

		<div class="content">
			{#if data.todos.length === 0}
				<p>No tasks yet.</p>
			{:else}
				<ul>
					{#each data.todos as todo (todo.id)}
						<li><div class="task-preview">{todo.text}</div></li>
					{/each}
				</ul>
			{/if}
		</div>

		<form method="POST" action="?/logout">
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
