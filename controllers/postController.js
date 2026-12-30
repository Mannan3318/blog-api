const posts = require("../data/posts");

let nextId = Math.max(0, ...posts.map(post => post.id)) + 1;

const getAllPosts = (req, res) => {
  res.status(200).json(posts);
};

const getPostById = (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post);
};

const isValidPost = (body) => {
  return body && ["title", "content", "author"].every(
    key => typeof body[key] === "string" && body[key].trim()
  );
};

const createPost = (req, res) => {
  if (!isValidPost(req.body)) {
    return res.status(400).json({
      message: "Title, content and author are required"
    });
  }

  const { title, content, author } = req.body;

  const newPost = {
    id: nextId++,
    title,
    content,
    author
  };

  posts.push(newPost);

  res.status(201).json(newPost);
};

const updatePost = (req, res) => {
  const post = posts.find(p => p.id === Number(req.params.id));

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (!isValidPost(req.body)) {
    return res.status(400).json({
      message: "Title, content and author are required"
    });
  }

  const { title, content, author } = req.body;

  post.title = title;
  post.content = content;
  post.author = author;

  res.status(200).json(post);
};

const deletePost = (req, res) => {
  const index = posts.findIndex(
    p => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);

  res.status(200).json({
    message: "Post deleted successfully"
  });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};