import { error, fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { findCategory } from '#lib/server/categories.ts';
import { completeTodo, createTodo, listTaskPage } from '#lib/server/todos.ts';

function requireUser(locals: App.Locals) {
	if (!locals.user) {
		redirect(303, '/');
	}
	return locals.user.id;
}

export async function loadTasks(locals: App.Locals, done: boolean) {
	const { todos, categories } = await listTaskPage(requireUser(locals), done);
	return { todos, categories };
}

export async function loadFilteredTasks(locals: App.Locals, done: boolean, categoryId: string) {
	const { todos, categories, category } = await listTaskPage(requireUser(locals), done, categoryId);
	if (!category) {
		error(404, 'Category not found.');
	}
	return { todos, categories, category };
}

async function getUserId(event: RequestEvent, categoryId?: string) {
	const userId = requireUser(event.locals);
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
