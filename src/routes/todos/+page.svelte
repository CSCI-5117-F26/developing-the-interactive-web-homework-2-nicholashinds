<script lang="ts">
	import ActiveTaskList from '#lib/components/active-task-list.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>

<ActiveTaskList todos={data.todos} message={form?.message} />

<section class="space-y-2">
	<h2 class="font-semibold" id="categories-heading">Categories</h2>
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
						<a class="min-w-0 flex-1 truncate underline" href={`/todos/${category.id}`}>
							{category.name}
						</a>
						<input type="hidden" name="id" value={category.id} />
						<Button size="sm" variant="outline" type="submit">Delete</Button>
					</form>
				</li>
			{/each}
		</ul>
	{/if}
</section>

<a href="/done">Completed tasks</a>
<form method="POST" action="?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
