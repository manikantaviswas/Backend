const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  department: String,
  year: String,
  skills: [String],
  mobile: String,
  github: String,
  linkedin: String
});

module.exports = mongoose.model('Student', StudentSchema);
