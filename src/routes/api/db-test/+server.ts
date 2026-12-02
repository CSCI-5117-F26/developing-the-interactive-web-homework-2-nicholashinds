import { json } from '@sveltejs/kit';
import { MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

export async function GET() {
	const client = new MongoClient(MONGODB_URI, {
		serverSelectionTimeoutMS: 10000
	});

	try {
		await client.connect();
		await client.db('todos').command({ ping: 1 });

		return json({ connected: true });
	} catch (error) {
		console.error('MongoDB connection test:', error);

		return json({ connected: false }, { status: 500 });
	} finally {
		await client.close();
	}
}
