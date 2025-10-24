const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Post Model
const Post = require('../models/Post');

// Middleware for JWT authentication
const auth = (req, res, next) => {
  // Simple auth middleware for prototype
  // In production, this would validate JWT tokens
  next();
};

// Configure storage for uploaded images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// @route   POST api/posts
// @desc    Create a new post with PIP photos
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { mainPhoto, selfiePhoto, caption, userId } = req.body;
    
    // In a real implementation, we would save the images to storage
    // For this prototype, we'll assume the images are base64 strings
    
    const newPost = new Post({
      user: userId || '000000000000000000000000', // Placeholder for prototype
      mainPhoto,
      selfiePhoto,
      caption
    });

    const post = await newPost.save();
    res.json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/posts
// @desc    Get all posts
// @access  Public
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate('user', ['username', 'profilePicture']);
    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/posts/:id
// @desc    Get post by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('user', ['username', 'profilePicture']);
    
    if (!post) {
      return res.status(404).json({ msg: 'Post not found' });
    }
    
    res.json(post);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Post not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   PUT api/posts/like/:id
// @desc    Like a post
// @access  Private
router.put('/like/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ msg: 'Post not found' });
    }
    
    // Check if the post has already been liked by this user
    const userId = req.body.userId || '000000000000000000000000'; // Placeholder
    if (post.likes.some(like => like.toString() === userId)) {
      return res.status(400).json({ msg: 'Post already liked' });
    }
    
    post.likes.unshift(userId);
    await post.save();
    
    res.json(post.likes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/posts/comment/:id
// @desc    Comment on a post
// @access  Private
router.post('/comment/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ msg: 'Post not found' });
    }
    
    const newComment = {
      text: req.body.text,
      user: req.body.userId || '000000000000000000000000' // Placeholder
    };
    
    post.comments.unshift(newComment);
    await post.save();
    
    res.json(post.comments);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;