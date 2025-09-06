
// models/Teacher.js
const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
  name: String,
  yearsOfExperience: Number,
  department: String,
  skills: [String]
});

module.exports = mongoose.model('Teacher', TeacherSchema);