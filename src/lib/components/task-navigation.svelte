<script lang="ts">
	import { unassigned } from '#lib/categories.ts';
	import { Button } from '#lib/components/ui/button/index.js';

	let {
		done = false,
		categoryId,
		categories
	}: {
		done?: boolean;
		categoryId?: string;
		categories: { id: string; name: string }[];
	} = $props();

	const categoryPath = $derived(categoryId ? `/${categoryId}` : '');
	const listPath = $derived(done ? '/done' : '/todos');
</script>

<nav class="flex flex-wrap gap-2">
	<Button href={`/todos${categoryPath}`} variant={done ? 'outline' : 'default'}>Active</Button>
	<Button href={`/done${categoryPath}`} variant={done ? 'default' : 'outline'}>Completed</Button>
</nav>

<nav class="flex flex-wrap gap-2">
	{#each [{ id: '', name: 'All tasks' }, unassigned, ...categories] as category (category.id)}
		<Button
			size="sm"
			class="max-w-full"
			variant={(categoryId ?? '') === category.id ? 'secondary' : 'outline'}
			href={category.id ? `${listPath}/${category.id}` : listPath}
		>
			<span class="truncate">{category.name}</span>
		</Button>
	{/each}
</nav>
