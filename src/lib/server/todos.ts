import { ObjectId } from 'mongodb';
import { db } from '#lib/server/mongo.js';

type Todo = {
	_id: ObjectId;
	text: string;
	done: boolean;
	createdAt: Date;
};

const users = db.collection<{ todos?: Todo[] }>('user');

export async function listTodos(userId: string, done: boolean) {
	const user = await users.findOne({ _id: new ObjectId(userId) }, { projection: { todos: 1 } });

	const todos = user?.todos ?? [];

	return todos
		.filter((todo) => todo.done === done)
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

export async function createTodo(userId: string, text: string) {
	const todo: Todo = {
		_id: new ObjectId(),
		text,
		done: false,
		createdAt: new Date()
	};

	const result = await users.updateOne({ _id: new ObjectId(userId) }, { $push: { todos: todo } });

	return result.matchedCount > 0;
}

export async function completeTodo(userId: string, todoId: string) {
	const result = await users.updateOne(
		{
			_id: new ObjectId(userId),
			'todos._id': new ObjectId(todoId)
		},
		{ $set: { 'todos.$.done': true } }
	);

	return result.matchedCount > 0;
}
