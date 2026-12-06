<script lang="ts">
	import ActiveTaskList from '#lib/components/active-task-list.svelte';
	import TaskNavigation from '#lib/components/task-navigation.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>
<TaskNavigation categories={data.categories} />

<ActiveTaskList todos={data.todos} message={form?.message} />

<details class="space-y-2" open={Boolean(form?.categoryError)}>
	<summary class="cursor-pointer font-semibold">Manage categories</summary>
	<p class="text-sm">Deleting a category moves its tasks to Unassigned.</p>
	<form method="POST" action="?/createCategory" class="grid justify-items-start gap-2">
		<label for="category-name">Category name</label>
		<Input id="category-name" name="name" type="text" required />
		<Button type="submit">Add category</Button>
	</form>
	{#if form?.categoryError}
		<p role="alert">{form.categoryError}</p>
	{/if}
	{#if data.categories.length === 0}
		<p>No categories yet</p>
	{:else}
		<ul class="list-disc pl-5" role="list">
			{#each data.categories as category (category.id)}
				<li>
					<form method="POST" action="?/deleteCategory" class="flex items-center gap-2">
						<span class="min-w-0 flex-1 truncate">{category.name}</span>
						<input type="hidden" name="id" value={category.id} />
						<Button size="sm" variant="outline" type="submit">Delete</Button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</details>

<form method="POST" action="?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
