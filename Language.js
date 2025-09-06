
// models/Language.js
const mongoose = require('mongoose');

const LanguageSchema = new mongoose.Schema({
  name: String,
  youtubeLink: String,
  documentLink: String,
  practiceLink: String
});

module.exports = mongoose.model('Language', LanguageSchema);