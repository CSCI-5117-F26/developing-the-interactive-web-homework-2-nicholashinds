import { getRequestEvent } from '$app/server';
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL } from '$app/env/private';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { betterAuth } from 'better-auth';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { client, db } from '#lib/server/mongo.ts';

export const auth = betterAuth({
	baseURL: BETTER_AUTH_URL,
	secret: BETTER_AUTH_SECRET,
	database: mongodbAdapter(db, {
		client
	}),
	emailAndPassword: { enabled: true },
	disabledPaths: ['/sign-in/social', '/link-social'],
	plugins: [sveltekitCookies(getRequestEvent)]
});
