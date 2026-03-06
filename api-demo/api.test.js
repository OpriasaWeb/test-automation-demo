const axios = require('axios');
const assert = require('assert');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// ─────────────────────────────────────────
// TEST 1: GET - Fetch a user
// ─────────────────────────────────────────
async function testGetUser() {
  console.log('\n📋 TEST 1: GET User');
  try {
    const res = await axios.get(`${BASE_URL}/users/1`);
    console.log('Response:', res.data);
    assert.strictEqual(res.status, 200, 'Status should be 200');
    assert.ok(res.data.id, 'User ID should exist');
    assert.ok(res.data.name, 'User name should exist');
    console.log('✅ PASSED - User fetched:', res.data.name);
  } catch (err) {
    console.error('❌ FAILED:', err.message);
  }
}

// ─────────────────────────────────────────
// TEST 2: POST - Create a post
// ─────────────────────────────────────────
async function testCreatePost() {
  console.log('\n📋 TEST 2: POST Create');
  try {
    const payload = { title: 'Test Post', body: 'Hello World', userId: 1 };
    const res = await axios.post(`${BASE_URL}/posts`, payload);
    console.log('Response:', res.data);
    assert.strictEqual(res.status, 201, 'Status should be 201');
    assert.strictEqual(res.data.title, 'Test Post', 'Title mismatch');
    console.log('✅ PASSED - Post created with ID:', res.data.id);
  } catch (err) {
    console.error('❌ FAILED:', err.message);
  }
}

// ─────────────────────────────────────────
// TEST 3: DELETE - Delete a post
// ─────────────────────────────────────────
async function testDeletePost() {
  console.log('\n📋 TEST 3: DELETE Post');
  try {
    const res = await axios.delete(`${BASE_URL}/posts/1`);
    assert.strictEqual(res.status, 200, 'Status should be 200');
    console.log('✅ PASSED - Post deleted successfully');
  } catch (err) {
    console.error('❌ FAILED:', err.message);
  }
}

// ─────────────────────────────────────────
// RUN ALL TESTS
// ─────────────────────────────────────────
async function runAll() {
  console.log('🚀 Running API Tests...');
  await testGetUser();
  await testCreatePost();
  await testDeletePost();
  console.log('\n🏁 All API Tests Done!');
}

runAll();