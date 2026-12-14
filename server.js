require('dotenv').config();
const express = require('express');
const connectDB = require('./db.js');
const Article = require('./models/article.js');
const articleRoutes = require('./routes/article.routes.js');

const app = express();
app.use(express.json());

app.use('/api', articleRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Text Search API is running' });
});

const PORT = process.env.PORT || 5000;

connectDB().then( async () => {
  await Article.syncIndexes();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});