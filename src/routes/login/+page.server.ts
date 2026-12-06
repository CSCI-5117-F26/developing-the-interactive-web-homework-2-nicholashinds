import { fail, redirect } from '@sveltejs/kit';
import { isAPIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import type { Actions, PageServerLoad } from './$types';

const signInFailed = 'Could not sign in with Vercel.';

// https://svelte.dev/docs/kit/load
export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) {
		redirect(303, '/todos');
	}

	const error = url.searchParams.get('error');
	if (error === 'account_not_linked') {
		return { signInError: 'This account is not linked to Vercel.' };
	}
	return { signInError: error ? signInFailed : '' };
};

export const actions: Actions = {
	default: async (event) => {
		if (event.locals.user) {
			redirect(303, '/todos');
		}
		let signInUrl: string | undefined;
		try {
			const result = await auth.api.signInSocial({
				headers: event.request.headers,
				body: {
					provider: 'vercel',
					callbackURL: '/todos',
					errorCallbackURL: '/login'
				}
			});
			signInUrl = result.url;
		} catch (error) {
			if (isAPIError(error)) {
				return fail(502, { signInError: signInFailed });
			}
			throw error;
		}

		if (!signInUrl) {
			return fail(502, { signInError: signInFailed });
		}

		redirect(303, signInUrl, { external: ['https://vercel.com'] });
	}
};
