import { loadFilteredTasks } from '#lib/server/todo-actions.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, params }) =>
	loadFilteredTasks(locals, true, params.category);
