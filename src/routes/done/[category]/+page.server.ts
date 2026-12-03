import { error, redirect } from '@sveltejs/kit';
import { findCategory } from '#lib/server/categories.js';
import { listTodos } from '#lib/server/todos.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const userId = locals.user.id;
	const category = await findCategory(userId, params.category);
	if (!category) {
		error(404, 'Category not found.');
	}

	return { category, todos: await listTodos(userId, true, category.id) };
};
