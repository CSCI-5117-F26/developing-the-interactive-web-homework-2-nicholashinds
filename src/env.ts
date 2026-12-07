import { defineEnvVars } from '@sveltejs/kit/env';

// https://svelte.dev/docs/kit/environment-variables
export const variables = defineEnvVars({
	BETTER_AUTH_URL: {},
	BETTER_AUTH_SECRET: {},
	MONGODB_URI: {}
});
