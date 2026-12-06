<script lang="ts">
	import ActiveTaskList from '#lib/components/active-task-list.svelte';
	import TaskNavigation from '#lib/components/task-navigation.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.category.name} | To-Do List</title>
</svelte:head>

<h1 class="wrap-anywhere">{data.category.name}</h1>
<TaskNavigation categories={data.categories} categoryId={data.category.id} />
<ActiveTaskList todos={data.todos} message={form?.message} categoryName={data.category.name} />

<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
