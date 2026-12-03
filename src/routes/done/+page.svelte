<script lang="ts">
	import CompletedTaskList from '#lib/components/completed-task-list.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed Tasks | To-Do List</title>
</svelte:head>

<h1>Completed tasks</h1>

<CompletedTaskList todos={data.todos} />

<a href="/todos">Active tasks</a>
<form method="POST" action="/todos?/logout">
	<Button variant="outline" type="submit">Log out</Button>
</form>
