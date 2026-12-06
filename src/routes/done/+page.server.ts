import { loadTasks } from '#lib/server/todo-actions.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => loadTasks(locals, true);
