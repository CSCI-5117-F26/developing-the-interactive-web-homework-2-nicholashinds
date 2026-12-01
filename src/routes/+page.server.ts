import { fail, redirect } from '@sveltejs/kit';
import { isAPIError } from 'better-auth/api';
import { auth } from '../lib/server/auth';
import type { PageServerLoad, RequestEvent } from './$types';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) {
		redirect(303, '/todos');
	}

	return { signInError: url.searchParams.has('error') };
};

// https://svelte.dev/docs/kit/form-actions#Default-actions
export const actions = {
	default: async (event: RequestEvent) => {
		let signInUrl: string | undefined;

		// https://better-auth.com/docs/concepts/api#calling-api-endpoints-on-the-server
		try {
			const result = await auth.api.signInSocial({
				headers: event.request.headers,
				body: {
					provider: 'vercel',
					callbackURL: '/todos',
					errorCallbackURL: '/'
				}
			});
			signInUrl = result.url;
		} catch (error) {
			if (isAPIError(error)) {
				return fail(502, { signInError: true });
			}
			throw error;
		}

		if (!signInUrl) {
			return fail(502, { signInError: true });
		}

		redirect(303, signInUrl, { external: ['https://vercel.com'] });
	}
};
