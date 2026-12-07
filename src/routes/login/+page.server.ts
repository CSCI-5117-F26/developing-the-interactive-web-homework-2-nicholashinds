import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) {
		redirect(303, '/todos');
	}

	return { signUp: url.searchParams.get('mode') === 'signup' };
};
