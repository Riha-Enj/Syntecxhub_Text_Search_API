const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: { 
        type: String, 
        required: true, 
        trim: true },

    body: { 
        type: String, 
        required: true },

    author: { 
        type: String, 
        required: true, 
        trim: true, 
        index: true },

    tags: [{ 
        type: String, 
        trim: true, 
        index: true }],
  },
  { timestamps: true }
);

// Full-text index with higher weight on title
articleSchema.index(
    { title: 'text', 
    body: 'text' }, 
    
    { weights: { 
        title: 3, 
        body: 1 } });

module.exports = mongoose.model('Article', articleSchema);