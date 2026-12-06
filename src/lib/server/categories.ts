import { ObjectId } from 'mongodb';
import { unassigned } from '#lib/categories.ts';
import { db } from '#lib/server/mongo.ts';

export type Category = {
	_id: ObjectId;
	name: string;
};

const users = db.collection<{ categories?: Category[] }>('user');

export function categoryOptions(categories: Category[] = []) {
	return categories
		.map((category) => ({ id: category._id.toHexString(), name: category.name }))
		.sort((a, b) => a.name.localeCompare(b.name));
}

export async function listCategories(userId: string) {
	const user = await users.findOne(
		{ _id: new ObjectId(userId) },
		{ projection: { categories: 1 } }
	);
	return categoryOptions(user?.categories);
}

export async function findCategory(userId: string, id: string) {
	if (id === unassigned.id) {
		return unassigned;
	}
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
	const categoryId = new ObjectId(id);
	// https://www.mongodb.com/docs/manual/tutorial/update-documents-with-aggregation-pipeline/
	const result = await users.updateOne(
		{ _id: new ObjectId(userId), 'categories._id': categoryId },
		[
			{
				$set: {
					categories: {
						$filter: {
							input: '$categories',
							as: 'category',
							cond: { $ne: ['$$category._id', categoryId] }
						}
					},
					todos: {
						$map: {
							input: { $ifNull: ['$todos', []] },
							as: 'task',
							in: {
								$cond: [
									{ $eq: ['$$task.categoryId', categoryId] },
									{ $mergeObjects: ['$$task', { categoryId: null }] },
									'$$task'
								]
							}
						}
					}
				}
			}
		]
	);
	return result.matchedCount > 0;
}
