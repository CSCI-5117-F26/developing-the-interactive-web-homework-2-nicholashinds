import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) {
		redirect(303, '/todos');
	}
};
