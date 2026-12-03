import { error, redirect } from '@sveltejs/kit';
import { findCategory } from '#lib/server/categories.js';
import { completeTask, createTask } from '#lib/server/todo-actions.js';
import { listTodos } from '#lib/server/todos.js';
import type { PageServerLoad, RequestEvent } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const userId = locals.user.id;
	const category = await findCategory(userId, params.category);
	if (!category) {
		error(404, 'Category not found.');
	}

	return { category, todos: await listTodos(userId, false, category.id) };
};

export const actions = {
	create: (event: RequestEvent) => createTask(event, event.params.category),
	complete: (event: RequestEvent) => completeTask(event, event.params.category)
};
