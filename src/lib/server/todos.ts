import { ObjectId } from 'mongodb';
import { db } from '#lib/server/mongo.js';

type Todo = {
	_id: ObjectId;
	text: string;
	done: boolean;
	createdAt: Date;
	categoryId?: ObjectId;
};

const users = db.collection<{ todos?: Todo[] }>('user');

export async function listTodos(userId: string, done: boolean, categoryId?: string) {
	const user = await users.findOne({ _id: new ObjectId(userId) }, { projection: { todos: 1 } });

	const todos = user?.todos ?? [];

	return todos
		.filter((todo) => todo.done === done && (!categoryId || todo.categoryId?.equals(categoryId)))
		.sort((a, b) => {
			const byDate = b.createdAt.getTime() - a.createdAt.getTime();
			return byDate || b._id.toString().localeCompare(a._id.toString());
		})
		.map((todo) => ({
			id: todo._id.toString(),
			text: todo.text
		}));
}

export async function findTodo(userId: string, todoId: string) {
	const user = await users.findOne(
		{ _id: new ObjectId(userId), 'todos._id': new ObjectId(todoId) },
		{ projection: { 'todos.$': 1 } }
	);
	return user?.todos?.[0];
}

export async function saveTodo(userId: string, todoId: string, text: string) {
	const result = await users.updateOne(
		{ _id: new ObjectId(userId), 'todos._id': new ObjectId(todoId) },
		{ $set: { 'todos.$.text': text } }
	);
	return result.matchedCount > 0;
}

export async function createTodo(userId: string, text: string, categoryId?: string) {
	const todo: Todo = {
		_id: new ObjectId(),
		text,
		done: false,
		createdAt: new Date()
	};

	const owner = { _id: new ObjectId(userId) };
	if (categoryId) {
		todo.categoryId = new ObjectId(categoryId);
	}

	const filter = todo.categoryId ? { ...owner, 'categories._id': todo.categoryId } : owner;
	const result = await users.updateOne(filter, { $push: { todos: todo } });

	return result.matchedCount > 0;
}

export async function completeTodo(userId: string, todoId: string, categoryId?: string) {
	const task = { _id: new ObjectId(todoId) };
	const match = categoryId ? { ...task, categoryId: new ObjectId(categoryId) } : task;
	const result = await users.updateOne(
		{ _id: new ObjectId(userId), todos: { $elemMatch: match } },
		{ $set: { 'todos.$.done': true } }
	);

	return result.matchedCount > 0;
}
