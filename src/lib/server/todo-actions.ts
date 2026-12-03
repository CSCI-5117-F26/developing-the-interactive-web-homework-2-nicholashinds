import { error, fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { findCategory } from '#lib/server/categories.js';
import { completeTodo, createTodo } from '#lib/server/todos.js';

async function getUserId(event: RequestEvent, categoryId?: string) {
	if (!event.locals.user) {
		redirect(303, '/');
	}

	const userId = event.locals.user.id;
	if (categoryId && !(await findCategory(userId, categoryId))) {
		error(404, 'Category not found.');
	}

	return userId;
}

export async function createTask(event: RequestEvent, categoryId?: string) {
	const userId = await getUserId(event, categoryId);
	const formData = await event.request.formData();
	const text = formData.get('text');

	if (typeof text !== 'string' || !text.trim()) {
		return fail(400, { message: 'Enter a task.' });
	}

	if (!(await createTodo(userId, text.trim(), categoryId))) {
		if (categoryId) {
			error(404, 'Category not found.');
		}
		return fail(404, { message: 'Could not add task.' });
	}

	redirect(303, categoryId ? `/todos/${categoryId}` : '/todos');
}

export async function completeTask(event: RequestEvent, categoryId?: string) {
	const userId = await getUserId(event, categoryId);
	const formData = await event.request.formData();
	const id = formData.get('id');

	if (typeof id !== 'string' || !ObjectId.isValid(id)) {
		return fail(400, { message: 'Invalid task ID.' });
	}

	if (!(await completeTodo(userId, id, categoryId))) {
		return fail(404, { message: 'Task not found.' });
	}

	redirect(303, categoryId ? `/todos/${categoryId}` : '/todos');
}
