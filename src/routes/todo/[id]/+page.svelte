<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Task Details | To-Do List</title>
</svelte:head>

<h1>Task Details</h1>
{#if data.todo.done}
	<p>Done</p>
{/if}

<form method="POST" action="?/save" class="grid justify-items-start gap-2">
	<label for="task-text">Task text</label>
	<Textarea
		class="field-sizing-fixed"
		id="task-text"
		name="text"
		rows={6}
		value={data.todo.text}
		required
	/>
	<label for="task-category">Category</label>
	<select
		class="w-full rounded-md border border-input bg-card px-2 py-2"
		id="task-category"
		name="categoryId"
		value={data.todo.categoryId}
	>
		{#each data.categories as category (category.id)}
			<option value={category.id}>{category.name}</option>
		{/each}
	</select>
	{#if form?.message}
		<p role="alert">{form.message}</p>
	{/if}
	<Button type="submit">Save task</Button>
</form>

{#if !data.todo.done}
	<form method="POST" action="?/complete">
		<Button variant="secondary" type="submit">Mark done</Button>
	</form>
{/if}

<a href="/todos">Active tasks</a>
<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
