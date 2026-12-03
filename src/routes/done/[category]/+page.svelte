<script lang="ts">
	import CompletedTaskList from '#lib/components/completed-task-list.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.category.name} - Completed | To-Do List</title>
</svelte:head>

<h1 class="wrap-anywhere">{data.category.name} - Completed</h1>
<CompletedTaskList todos={data.todos} />

<a href={`/todos/${data.category.id}`}>Active in this category</a>
<a href="/done">All completed tasks</a>
<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
