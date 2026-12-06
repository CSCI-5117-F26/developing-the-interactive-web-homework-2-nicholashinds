import { error, fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { unassigned } from '#lib/categories.ts';
import { findCategory, listCategories } from '#lib/server/categories.ts';
import { completeTodo, findTodo, saveTodo } from '#lib/server/todos.ts';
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
	const categories = await listCategories(userId);
	const categoryId = categories.find((category) => todo.categoryId?.equals(category.id))?.id;
	return {
		todo: { text: todo.text, done: todo.done, categoryId: categoryId ?? unassigned.id },
		categories: [unassigned, ...categories]
	};
};

export const actions = {
	save: async (event: RequestEvent) => {
		const { userId, todoId } = getTaskIds(event);
		const form = await event.request.formData();
		const text = form.get('text');

		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Enter a task.' });
		}

		const categoryId = form.get('categoryId');
		if (
			categoryId !== null &&
			(typeof categoryId !== 'string' || !(await findCategory(userId, categoryId)))
		) {
			return fail(400, { message: 'Choose an available category.' });
		}

		if (!(await saveTodo(userId, todoId, text.trim(), categoryId ?? undefined))) {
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
