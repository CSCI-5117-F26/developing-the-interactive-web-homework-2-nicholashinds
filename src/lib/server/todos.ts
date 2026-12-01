import { db } from './mongo';

type Todo = {
	userId: string;
	text: string;
	done: boolean;
	createdAt: Date;
};

export const todos = db.collection<Todo>('todos');

export async function listTodos(userId: string, done: boolean) {
	const query = { userId, done };
	const cursor = todos.find(query).sort({ createdAt: -1, _id: -1 });
	const documents = await cursor.toArray();

	return documents.map((todo) => ({ id: todo._id.toHexString(), text: todo.text }));
}
