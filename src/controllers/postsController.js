// BUG-3: create does not check if authorId refers to an existing user
// BUG-4: getAll leaks full author object instead of returning authorId only
// REFACTOR: same loop pattern copy-pasted from usersController
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

function getAll(req, res) {
  // BUG-4: should return posts as-is, not join user data here without intent
  var result = db.posts.map(function (post) {
    var author = null;
    for (var i = 0; i < db.users.length; i++) {
      if (db.users[i].id == post.authorId) {
        author = db.users[i];
      }
    }
    return Object.assign({}, post, { author: author });
  });
  res.json(result);
}

function getById(req, res) {
  var post = null;
  for (var i = 0; i < db.posts.length; i++) {
    if (db.posts[i].id == req.params.id) {
      post = db.posts[i];
    }
  }
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
}

function create(req, res) {
  var title = req.body.title;
  var body = req.body.body;
  var authorId = req.body.authorId;

  // BUG-3: authorId is not validated against db.users
  if (!title || !body || !authorId) {
    return res.status(400).json({ error: 'title, body and authorId are required' });
  }

  var newPost = {
    id: uuidv4(),
    title: title,
    body: body,
    authorId: authorId,
  };

  db.posts.push(newPost);
  res.status(201).json(newPost);
}

function remove(req, res) {
  var idx = -1;
  for (var i = 0; i < db.posts.length; i++) {
    if (db.posts[i].id == req.params.id) {
      idx = i;
    }
  }

  if (idx === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  db.posts.splice(idx, 1);
  res.status(204).send();
}

function putAll(req, res) {
  var posts = req.body.posts;

  if (!Array.isArray(posts)) {
    return res.status(400).json({ error: 'posts must be an array' });
  }

  for (var i = 0; i < posts.length; i++) {
    var post = posts[i];
    if (!post.id || typeof post.id !== 'string') {
      return res.status(400).json({ error: 'Each post must have a valid id' });
    }
    if (post.authorId) {
      var authorExists = false;
      for (var j = 0; j < db.users.length; j++) {
        if (db.users[j].id === post.authorId) {
          authorExists = true;
          break;
        }
      }
      if (!authorExists) {
        return res.status(400).json({ error: 'authorId does not refer to an existing user' });
      }
    }
  }

  db.posts = posts;
  res.json({ posts: db.posts });
}

function update(req, res) {
  var idx = -1;
  for (var i = 0; i < db.posts.length; i++) {
    if (db.posts[i].id === req.params.id) {
      idx = i;
    }
  }

  if (idx === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const allowedFields = ['title', 'body', 'authorId'];
  const updates = {};
  
  if (req.body.title !== undefined) {
    updates.title = req.body.title;
  }
  if (req.body.body !== undefined) {
    updates.body = req.body.body;
  }
  if (req.body.authorId !== undefined) {
    const authorExists = db.users.some(u => u.id === req.body.authorId);
    if (!authorExists) {
      return res.status(400).json({ error: 'authorId does not refer to an existing user' });
    }
    updates.authorId = req.body.authorId;
  }

  db.posts[idx] = Object.assign({}, db.posts[idx], updates);
  res.json(db.posts[idx]);
}

module.exports = { getAll, getById, create, remove, update, putAll };
