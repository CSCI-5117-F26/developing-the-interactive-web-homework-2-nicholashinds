import { completeTask, createTask, loadFilteredTasks } from '#lib/server/todo-actions.ts';
import type { PageServerLoad, RequestEvent } from './$types';

export const load: PageServerLoad = ({ locals, params }) =>
	loadFilteredTasks(locals, false, params.category);

export const actions = {
	create: (event: RequestEvent) => createTask(event, event.params.category),
	complete: (event: RequestEvent) => completeTask(event, event.params.category)
};
