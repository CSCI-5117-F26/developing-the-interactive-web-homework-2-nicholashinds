<!-- Adapted from the login-01 block at https://shadcn-svelte.com/blocks/login -->
<script lang="ts">
	import { authClient } from '#lib/auth-client.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import {
		FieldGroup,
		Field,
		FieldLabel,
		FieldDescription
	} from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	let { signUp }: { signUp: boolean } = $props();
	const id = $props.id();

	let message = $state('');
	let submitting = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (submitting || !(event.currentTarget instanceof HTMLFormElement)) return;

		const form = new FormData(event.currentTarget);
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');
		const failure = signUp ? 'Could not create account.' : 'Could not sign in.';

		message = '';
		submitting = true;
		try {
			// https://better-auth.com/docs/authentication/email-password
			const { error } = signUp
				? await authClient.signUp.email({ name: email.split('@')[0], email, password })
				: await authClient.signIn.email({ email, password });

			if (error) {
				message = failure;
			} else {
				window.location.assign('/todos');
			}
		} catch {
			message = failure;
		} finally {
			submitting = false;
		}
	}
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title class="text-2xl"><h1>To-Do List</h1></Card.Title>
		<Card.Description>{signUp ? 'Create an account' : 'Sign in'}</Card.Description>
	</Card.Header>
	<Card.Content>
		<form method="POST" onsubmit={submit}>
			<FieldGroup class="gap-4">
				<Field>
					<FieldLabel for="email-{id}">Email</FieldLabel>
					<Input id="email-{id}" name="email" type="email" autocomplete="username" required />
				</Field>
				<Field>
					<FieldLabel for="password-{id}">Password</FieldLabel>
					<Input
						id="password-{id}"
						name="password"
						type="password"
						autocomplete={signUp ? 'new-password' : 'current-password'}
						minlength={signUp ? 8 : undefined}
						maxlength={128}
						required
					/>
				</Field>
				<Field>
					<Button type="submit" class="w-full" disabled={submitting}>
						{signUp ? 'Create account' : 'Sign in'}
					</Button>
					{#if message}<p role="alert">{message}</p>{/if}
					<FieldDescription class="text-center">
						{#if signUp}
							Already have an account? <a href="/login">Sign in</a>
						{:else}
							Don't have an account? <a href="/login?mode=signup">Sign up</a>
						{/if}
					</FieldDescription>
				</Field>
			</FieldGroup>
		</form>
	</Card.Content>
</Card.Root>
