import { error, fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { completeTodo, findTodo, saveTodo } from '#lib/server/todos.js';
import type { PageServerLoad, RequestEvent } from './$types';

function getTaskIds(event: RequestEvent) {
	if (!event.locals.user) {
		redirect(303, '/');
	}

	const todoId = event.params.id;
	if (!ObjectId.isValid(todoId)) {
		error(404, 'Task not found.');
	}

	return { userId: event.locals.user.id, todoId };
}

export const load: PageServerLoad = async (event) => {
	const { userId, todoId } = getTaskIds(event);
	const todo = await findTodo(userId, todoId);
	if (!todo) {
		error(404, 'Task not found.');
	}
	return { todo: { text: todo.text, done: todo.done } };
};

export const actions = {
	save: async (event: RequestEvent) => {
		const { userId, todoId } = getTaskIds(event);
		const form = await event.request.formData();
		const text = form.get('text');

		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a task.' });
		}

		if (!(await saveTodo(userId, todoId, text.trim()))) {
			error(404, 'Task not found.');
		}

		redirect(303, `/todo/${todoId}`);
	},
	complete: async (event: RequestEvent) => {
		const { userId, todoId } = getTaskIds(event);
		if (!(await completeTodo(userId, todoId))) {
			error(404, 'Task not found.');
		}

		redirect(303, '/done');
	}
};
