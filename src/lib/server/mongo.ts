import { MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

// Adapted from https://better-auth.com/docs/adapters/mongo
export const client = new MongoClient(MONGODB_URI);
// await client.connect();
export const db = client.db('todos');
