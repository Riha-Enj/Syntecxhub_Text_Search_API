const Article = require('../models/article.js');

// Create a single article
const createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Seed sample articles for quick testing
const seedArticles = async (req, res) => {
  try {
    const sample = [
      {
        title: 'Getting Started with MongoDB Text Search',
        body: 'MongoDB provides text indexes to support full-text search queries on string content.',
        author: 'alice',
        tags: ['mongodb', 'backend', 'search'],
      },
      {
        title: 'Express REST API Best Practices',
        body: 'Structuring routes, middleware, and error handling in Node.js and Express.',
        author: 'bob',
        tags: ['nodejs', 'express', 'backend'],
      },
      {
        title: 'Indexing Strategies in Mongoose',
        body: 'How compound indexes and text indexes improve query performance and relevance.',
        author: 'alice',
        tags: ['mongodb', 'mongoose', 'performance'],
      },
    ];

    const created = await Article.insertMany(sample);
    res.status(201).json({ count: created.length, data: created });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search articles by query + optional tags & author filters, sorted by relevance
const searchArticles = async (req, res) => {
  try {
    const { q, tags, author } = req.query;
    const filter = {};

    if (q && q.trim()) {
      filter.$text = { $search: q.trim() };
    }
    if (author && author.trim()) {
      filter.author = author.trim();
    }
    if (tags && tags.trim()) {
      filter.tags = { $in: tags.split(',').map((t) => t.trim()).filter(Boolean) };
    }

    const projection = filter.$text ? { score: { $meta: 'textScore' } } : {};
    const sortOrder = filter.$text ? { score: { $meta: 'textScore' } } : { createdAt: -1 };

    const results = await Article.find(filter, projection).sort(sortOrder);
    res.json({ count: results.length, results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createArticle, seedArticles, searchArticles };