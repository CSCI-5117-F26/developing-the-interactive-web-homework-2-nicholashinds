import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/server/auth.js';
import { completeTodo, createTodo, listTodos } from '#lib/server/todos.js';
import type { PageServerLoad, RequestEvent } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	return { todos: await listTodos(locals.user.id, false) };
};

// Adapted from https://svelte.dev/docs/kit/form-actions#Named-actions
export const actions = {
	create: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		// https://svelte.dev/docs/kit/form-actions#Anatomy-of-an-action
		const formData = await event.request.formData();
		const text = formData.get('text');
		if (typeof text !== 'string' || text.trim() === '') {
			return fail(400, { message: 'Enter a task.' });
		}

		if (!(await createTodo(event.locals.user.id, text.trim()))) {
			return fail(404, { message: 'Could not add task.' });
		}

		redirect(303, '/todos');
	},
	complete: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		const formData = await event.request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string' || !ObjectId.isValid(id)) {
			return fail(400, { message: 'Invalid task ID.' });
		}

		if (!(await completeTodo(event.locals.user.id, id))) {
			return fail(404, { message: 'Task not found.' });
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
