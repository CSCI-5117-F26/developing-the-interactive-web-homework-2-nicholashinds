import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/server/auth.js';
import { createCategory, deleteCategory, listCategories } from '#lib/server/categories.js';
import { completeTask, createTask } from '#lib/server/todo-actions.js';
import { listTodos } from '#lib/server/todos.js';
import type { PageServerLoad, RequestEvent } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const userId = locals.user.id;
	const [todos, categories] = await Promise.all([listTodos(userId, false), listCategories(userId)]);
	return { todos, categories };
};

// Adapted from https://svelte.dev/docs/kit/form-actions#Named-actions
export const actions = {
	create: createTask,
	complete: completeTask,
	createCategory: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		// https://svelte.dev/docs/kit/form-actions#Anatomy-of-an-action
		const formData = await event.request.formData();
		const name = formData.get('name');
		if (typeof name !== 'string' || !name.trim()) {
			return fail(400, { categoryError: 'Enter a category name.' });
		}

		if (!(await createCategory(event.locals.user.id, name.trim()))) {
			return fail(404, { categoryError: 'Could not add category.' });
		}

		redirect(303, '/todos');
	},
	deleteCategory: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		const formData = await event.request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string' || !ObjectId.isValid(id)) {
			return fail(400, { categoryError: 'Invalid category ID.' });
		}

		if (!(await deleteCategory(event.locals.user.id, id))) {
			return fail(404, { categoryError: 'Category not found.' });
		}

		redirect(303, '/todos');
	},
	logout: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		// https://better-auth.com/docs/concepts/api#calling-api-endpoints-on-the-server
		await auth.api.signOut({ headers: event.request.headers });
		redirect(303, '/');
	}
};
