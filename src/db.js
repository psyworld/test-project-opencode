// In-memory store simulating a database
const users = [
  { id: '1', name: 'Alice', email: 'alice@example.com', age: 30 },
  { id: '2', name: 'Bob', email: 'bob@example.com', age: 25 },
];

const posts = [
  { id: '1', title: 'Hello World', body: 'First post', authorId: '1' },
  { id: '2', title: 'Node.js tips', body: 'Use async/await', authorId: '2' },
];

module.exports = { users, posts };
