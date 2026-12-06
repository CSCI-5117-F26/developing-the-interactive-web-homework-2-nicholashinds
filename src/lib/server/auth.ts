import { getRequestEvent } from '$app/server';
import {
	BETTER_AUTH_SECRET,
	BETTER_AUTH_URL,
	VERCEL_CLIENT_ID,
	VERCEL_CLIENT_SECRET
} from '$app/env/private';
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
	account: { encryptOAuthTokens: true },
	// Adapted from https://better-auth.com/docs/authentication/vercel
	socialProviders: {
		vercel: {
			clientId: VERCEL_CLIENT_ID,
			clientSecret: VERCEL_CLIENT_SECRET,
			scope: ['openid', 'email', 'profile'],
			tokenEndpointAuth: { method: 'client_secret_basic' }
		}
	},
	disabledPaths: ['/link-social'],
	plugins: [sveltekitCookies(getRequestEvent)]
});
