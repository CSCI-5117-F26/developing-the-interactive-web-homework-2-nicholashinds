import { ObjectId } from 'mongodb';
import { db } from '#lib/server/mongo.js';

type Category = {
	_id: ObjectId;
	name: string;
};

const users = db.collection<{ categories?: Category[] }>('user');

export async function listCategories(userId: string) {
	const user = await users.findOne(
		{ _id: new ObjectId(userId) },
		{ projection: { categories: 1 } }
	);
	const categories = user?.categories ?? [];
	return categories
		.sort((a, b) => a.name.localeCompare(b.name))
		.map((category) => ({ id: category._id.toHexString(), name: category.name }));
}

export async function findCategory(userId: string, id: string) {
	if (!ObjectId.isValid(id)) {
		return undefined;
	}

	const user = await users.findOne(
		{ _id: new ObjectId(userId), 'categories._id': new ObjectId(id) },
		{ projection: { 'categories.$': 1 } }
	);
	const category = user?.categories?.[0];
	if (category) {
		return { id: category._id.toHexString(), name: category.name };
	}
}

export async function createCategory(userId: string, name: string) {
	const category = { _id: new ObjectId(), name };
	const result = await users.updateOne(
		{ _id: new ObjectId(userId) },
		{ $push: { categories: category } }
	);
	return result.matchedCount > 0;
}

export async function deleteCategory(userId: string, id: string) {
	const result = await users.updateOne(
		{ _id: new ObjectId(userId) },
		{ $pull: { categories: { _id: new ObjectId(id) } } }
	);
	return result.modifiedCount > 0;
}
