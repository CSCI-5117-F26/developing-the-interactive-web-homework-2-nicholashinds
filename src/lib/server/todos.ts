import { ObjectId } from 'mongodb';
import { unassigned } from '#lib/categories.ts';
import { categoryOptions, findCategory, type Category } from '#lib/server/categories.ts';
import { db } from '#lib/server/mongo.ts';

type Todo = {
	_id: ObjectId;
	text: string;
	done: boolean;
	createdAt: Date;
	categoryId?: ObjectId | null;
};

const users = db.collection<{ todos?: Todo[]; categories?: Category[] }>('user');

export async function listTaskPage(userId: string, done: boolean, categoryId?: string) {
	const user = await users.findOne(
		{ _id: new ObjectId(userId) },
		{ projection: { todos: 1, categories: 1 } }
	);
	const categories = categoryOptions(user?.categories);
	const categoriesById = new Map(categories.map((category) => [category.id, category]));
	const category =
		categoryId === unassigned.id ? unassigned : categoriesById.get(categoryId?.toLowerCase() ?? '');
	if (categoryId && !category) {
		return { todos: [], categories, category };
	}

	const todos = (user?.todos ?? [])
		.filter((todo) => todo.done === done)
		.sort((a, b) => {
			const byDate = b.createdAt.getTime() - a.createdAt.getTime();
			return byDate || b._id.toString().localeCompare(a._id.toString());
		})
		.map((todo) => {
			const taskCategory = categoriesById.get(todo.categoryId?.toHexString() ?? '') ?? unassigned;
			return {
				id: todo._id.toString(),
				text: todo.text,
				categoryId: taskCategory.id,
				categoryName: taskCategory.name
			};
		})
		.filter((todo) => !category || todo.categoryId === category.id);

	return { todos, categories, category };
}

export async function findTodo(userId: string, todoId: string) {
	const user = await users.findOne(
		{ _id: new ObjectId(userId), 'todos._id': new ObjectId(todoId) },
		{ projection: { 'todos.$': 1 } }
	);
	return user?.todos?.[0];
}

export async function saveTodo(userId: string, todoId: string, text: string, categoryId?: string) {
	const taskId = new ObjectId(todoId);
	const category = categoryId && categoryId !== unassigned.id ? new ObjectId(categoryId) : null;
	const filter = {
		_id: new ObjectId(userId),
		'todos._id': taskId,
		...(category ? { 'categories._id': category } : {})
	};
	const fields = categoryId
		? { 'todos.$[task].text': text, 'todos.$[task].categoryId': category }
		: { 'todos.$[task].text': text };
	const result = await users.updateOne(
		filter,
		{ $set: fields },
		{ arrayFilters: [{ 'task._id': taskId }] }
	);
	return result.matchedCount > 0;
}

export async function createTodo(userId: string, text: string, categoryId?: string) {
	const todo: Todo = {
		_id: new ObjectId(),
		text,
		done: false,
		createdAt: new Date(),
		categoryId: categoryId && categoryId !== unassigned.id ? new ObjectId(categoryId) : null
	};

	const owner = { _id: new ObjectId(userId) };
	const filter = todo.categoryId ? { ...owner, 'categories._id': todo.categoryId } : owner;
	const result = await users.updateOne(filter, { $push: { todos: todo } });

	return result.matchedCount > 0;
}

export async function completeTodo(userId: string, todoId: string, categoryId?: string) {
	const taskId = new ObjectId(todoId);
	const match: { _id: ObjectId; categoryId?: ObjectId | null } = { _id: taskId };
	let category: ObjectId | undefined;

	if (categoryId === unassigned.id) {
		const task = await findTodo(userId, todoId);
		if (!task || (task.categoryId && (await findCategory(userId, task.categoryId.toHexString())))) {
			return false;
		}
		match.categoryId = task.categoryId ?? null;
	} else if (categoryId) {
		category = new ObjectId(categoryId);
		match.categoryId = category;
	}

	const result = await users.updateOne(
		{
			_id: new ObjectId(userId),
			todos: { $elemMatch: match },
			...(category ? { 'categories._id': category } : {})
		},
		{ $set: { 'todos.$[task].done': true } },
		{ arrayFilters: [{ 'task._id': taskId }] }
	);
	return result.matchedCount > 0;
}
