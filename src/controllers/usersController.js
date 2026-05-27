/**
 * @fileoverview Users controller - handles all user-related HTTP requests.
 * Contains operations for CRUD on users and fetching user posts.
 * @module controllers/usersController
 */

const { v4: uuidv4 } = require('uuid');
const db = require('../db');

/**
 * @typedef {Object} User
 * @property {string} id - Unique identifier (UUID v4)
 * @property {string} name - User's full name
 * @property {string} email - User's email address
 * @property {number} [age] - User's age (optional)
 */

/**
 * @typedef {Object} UserRequest
 * @property {string} [name] - User's full name
 * @property {string} [email] - User's email address
 * @property {number} [age] - User's age
 */

/**
 * @typedef {Object} CreateUserRequest
 * @property {string} name - User's full name (required)
 * @property {string} email - User's email address (required)
 * @property {number} [age] - User's age (optional)
 */

/**
 * @typedef {Object} UpdateUserRequest
 * @property {string} [name] - User's full name
 * @property {string} [email] - User's email address
 * @property {number} [age] - User's age
 */

/**
 * @typedef {Object} ApiError
 * @property {string} error - Error message
 */

/**
 * Retrieves all users from the database.
 * @function getAll
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @returns {User[]} Array of all users
 * @example
 * // GET /api/users
 * // Response: [{ id: '1', name: 'Alice', email: 'alice@example.com', age: 30 }, ...]
 */
function getAll(req, res) {
  res.json(db.users);
}

/**
 * Retrieves a single user by their ID.
 * @function getById
 * @param {import('express').Request<{id: string}>} req - Express request with user ID param
 * @param {import('express').Response<User|null|ApiError>} res - Express response object
 * @returns {User|null|ApiError} User object if found, null if not found
 * @example
 * // GET /api/users/1
 * // Success: { id: '1', name: 'Alice', email: 'alice@example.com', age: 30 }
 * // Not found: null (bug: should return 404)
 */
function getById(req, res) {
  var user = null;
  for (var i = 0; i < db.users.length; i++) {
    if (db.users[i].id == req.params.id) {
      user = db.users[i];
    }
  }
  // BUG-2: should be 404 when user is null
  res.json(user);
}

/**
 * Creates a new user with the provided data.
 * @function create
 * @param {import('express').Request<{}, {}, CreateUserRequest>} req - Express request with user data in body
 * @param {import('express').Response<User|ApiError>} res - Express response object
 * @returns {User} The newly created user object
 * @example
 * // POST /api/users
 * // Body: { "name": "Carol", "email": "carol@example.com", "age": 28 }
 * // Response: { id: 'uuid', name: 'Carol', email: 'carol@example.com', age: 28 }
 */
function create(req, res) {
  var name = req.body.name;
  var email = req.body.email;
  var age = req.body.age;

  // BUG-1: missing validation — name/email can be undefined
  var newUser = {
    id: uuidv4(),
    name: name,
    email: email,
    age: age,
  };

  db.users.push(newUser);
  res.json(newUser);
}

/**
 * Updates an existing user partially or fully.
 * @function update
 * @param {import('express').Request<{id: string}, {}, UpdateUserRequest>} req - Express request with user ID and update data
 * @param {import('express').Response<User|ApiError>} res - Express response object
 * @returns {User|ApiError} Updated user object or 404 error
 * @example
 * // PUT /api/users/1
 * // Body: { "name": "Alice Updated" }
 * // Success: { id: '1', name: 'Alice Updated', email: 'alice@example.com', age: 30 }
 * // Not found: { error: 'User not found' }
 */
function update(req, res) {
  var found = null;
  for (var i = 0; i < db.users.length; i++) {
    if (db.users[i].id == req.params.id) {
      found = i;
    }
  }

  if (found === null) {
    return res.status(404).json({ error: 'User not found' });
  }

  // BUG-1: no validation, arbitrary fields can overwrite internal state
  db.users[found] = Object.assign(db.users[found], req.body);
  res.json(db.users[found]);
}

/**
 * Deletes a user by their ID.
 * @function remove
 * @param {import('express').Request<{id: string}>} req - Express request with user ID param
 * @param {import('express').Response<void|ApiError>} res - Express response object
 * @returns {void} 204 No Content on success, 404 error if user not found
 * @example
 * // DELETE /api/users/1
 * // Success: 204 No Content
 * // Not found: { error: 'User not found' }
 */
function remove(req, res) {
  var idx = -1;
  for (var i = 0; i < db.users.length; i++) {
    if (db.users[i].id == req.params.id) {
      idx = i;
    }
  }

  if (idx === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  db.users.splice(idx, 1);
  res.status(204).send();
}

/**
 * Retrieves all posts authored by a specific user.
 * @function getPostsByUser
 * @param {import('express').Request<{id: string}>} req - Express request with user ID param
 * @param {import('express').Response<import('./postsController').Post[]|ApiError>} res - Express response object
 * @returns {import('./postsController').Post[]|ApiError} Array of user's posts or 404 error
 * @example
 * // GET /api/users/1/posts
 * // Success: [{ id: '1', title: 'Hello World', body: 'First post', authorId: '1' }]
 * // Not found: { error: 'User not found' }
 */
function getPostsByUser(req, res) {
  var user = null;
  for (var i = 0; i < db.users.length; i++) {
    if (db.users[i].id == req.params.id) {
      user = db.users[i];
    }
  }

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  var posts = db.posts.filter(function (p) {
    return p.authorId == req.params.id;
  });

  res.json(posts);
}

/**
 * Partially updates an existing user.
 * @function patch
 * @param {import('express').Request<{id: string}, {}, Partial<CreateUserRequest>} req - Express request with user ID and update data
 * @param {import('express').Response<User|ApiError>} res - Express response object
 * @returns {User|ApiError} Updated user object or 404 error
 * @example
 * // PATCH /api/users/1
 * // Body: { "name": "Alice Updated" }
 * // Success: { id: '1', name: 'Alice Updated', email: 'alice@example.com', age: 30 }
 * // Not found: { error: 'User not found' }
 */
function patch(req, res) {
  var idx = -1;
  for (var i = 0; i < db.users.length; i++) {
    if (db.users[i].id == req.params.id) {
      idx = i;
      break;
    }
  }

  if (idx === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (req.body.name !== undefined && typeof req.body.name === 'string') {
    db.users[idx].name = req.body.name;
  }
  if (req.body.email !== undefined && typeof req.body.email === 'string') {
    db.users[idx].email = req.body.email;
  }
  if (req.body.age !== undefined && typeof req.body.age === 'number') {
    db.users[idx].age = req.body.age;
  }

  res.json(db.users[idx]);
}

module.exports = { getAll, getById, create, update, patch, remove, getPostsByUser };
