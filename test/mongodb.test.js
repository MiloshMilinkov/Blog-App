import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';
import connectDb from '../server/config/db.js';
import Post from '../server/Models/Post.js';
import User from '../server/Models/User.js';
import { patchPostById } from '../server/Services/postsService.js';
import { registerUser } from '../server/Services/usersServices.js';

test('the driver accepts the app connection options before opening a socket', async (t) => {
  process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/blog_test';
  const stop = new Error('stop before network access');
  t.mock.method(mongoose.mongo.MongoClient.prototype, 'connect', async () => {
    throw stop;
  });
  await assert.rejects(connectDb(), (error) => error === stop);
});

test('registration hashes the password and profile edits preserve the hash', async (t) => {
  t.mock.method(User.collection, 'insertOne', async (doc) => ({ insertedId: doc._id }));
  t.mock.method(User.collection, 'updateOne', async () => ({ matchedCount: 1 }));

  const password = 'dummy-password';
  const user = await registerUser({ username: 'tester', email: 'test@example.com', password });
  const hash = user.passwordHash;
  assert.notEqual(hash, password);
  assert.equal(await user.verifyPassword(password), true);
  assert.equal(await user.verifyPassword('wrong'), false);

  user.username = 'updated';
  await user.save();
  assert.equal(user.passwordHash, hash);
});

test('post edits request the updated document from MongoDB', async (t) => {
  const id = new mongoose.Types.ObjectId();
  t.mock.method(Post.collection, 'findOneAndUpdate', async (filter, update, options) => {
    assert.ok(id.equals(filter._id));
    assert.equal(options.returnDocument, 'after');
    return { _id: id, ...update.$set };
  });

  const post = await patchPostById(id.toString(), { title: 'Updated', body: 'New text' });
  assert.equal(post.title, 'Updated');
});
