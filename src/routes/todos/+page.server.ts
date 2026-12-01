import { redirect } from '@sveltejs/kit';
import { auth } from '../../lib/server/auth';
import type { PageServerLoad, RequestEvent } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}
};

// https://svelte.dev/docs/kit/form-actions#Default-actions
export const actions = {
	default: async (event: RequestEvent) => {
		if (!event.locals.user) {
			redirect(303, '/');
		}

		// https://better-auth.com/docs/concepts/api#calling-api-endpoints-on-the-server
		await auth.api.signOut({ headers: event.request.headers });
		redirect(303, '/');
	}
};
