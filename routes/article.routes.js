const express = require('express');
const {
  createArticle,
  seedArticles,
  searchArticles,
} = require('../controller/article.controller.js');

const router = express.Router();

router.post('/articles', createArticle);
router.post('/seed', seedArticles);
router.get('/search', searchArticles);

module.exports = router;