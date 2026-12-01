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
			{#if form?.completionError}
				<p class="help is-danger" role="alert">{form.completionError}</p>
			{/if}
			{#if data.todos.length === 0}
				<p>No tasks yet.</p>
			{:else}
				<ul>
					{#each data.todos as todo (todo.id)}
						<li>
							<form method="POST" action="?/complete" class="is-flex is-align-items-center">
								<div class="task-preview is-flex-grow-1">{todo.text}</div>
								<input type="hidden" name="id" value={todo.id} />
								<button
									class="button is-small ml-3"
									type="submit"
									aria-label={`Mark done: ${todo.text}`}
								>
									Mark done
								</button>
							</form>
						</li>
					{/each}
				</ul>
			{/if}
		</div>

		<p class="block"><a href="/done">Completed tasks</a></p>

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
