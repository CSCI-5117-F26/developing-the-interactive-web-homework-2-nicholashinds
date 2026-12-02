import { redirect } from '@sveltejs/kit';
import { listTodos } from '#lib/server/todos.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	return { todos: await listTodos(locals.user.id, true) };
};
