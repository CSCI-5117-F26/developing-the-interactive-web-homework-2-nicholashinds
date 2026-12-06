<script lang="ts">
	import CompletedTaskList from '#lib/components/completed-task-list.svelte';
	import TaskNavigation from '#lib/components/task-navigation.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed Tasks | To-Do List</title>
</svelte:head>

<h1>Completed tasks</h1>
<TaskNavigation categories={data.categories} done />

<CompletedTaskList todos={data.todos} />

<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
