const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Student = require('./Student');
const Language = require('./Language');
const Teacher = require('./Teacher');

// Register Student
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    const exists = await Student.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new Student({ ...req.body, password: hashedPassword });

    await student.save();
    res.status(201).json({ message: 'Student registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login Student
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    res.json(student); // return student info (you can exclude password here)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.get('/students', async (req, res) => {
  try {
    const { name, skill } = req.query;

    let query = {};
    if (name || skill) {
      query = {
        $or: []
      };

      if (name) {
        query.$or.push({ name: { $regex: name, $options: 'i' } });
      }
      if (skill) {
        query.$or.push({ skills: { $regex: skill, $options: 'i' } });
      }
    }

    const students = await Student.find(query);
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Get student by ID
router.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Login (basic logic, adjust with JWT if needed)
router.post('/admin-login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin' && password === 'admin') {
    return res.json({ message: 'Admin login successful' });
  }
  res.status(401).json({ message: 'Invalid admin credentials' });
});


// Create Language
router.post('/languages', async (req, res) => {
  try {
    const language = new Language(req.body);
    await language.save();
    res.status(201).json(language);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Get Languages with optional search
router.get('/languages', async (req, res) => {
  try {
    const { name } = req.query;
    const query = name ? { name: { $regex: name, $options: 'i' } } : {};
    const languages = await Language.find(query);
    res.json(languages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// Create Teacher
router.post('/teachers', async (req, res) => {
  try {
    const teacher = new Teacher(req.body);
    await teacher.save();
    res.status(201).json(teacher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Teachers with name and skill search
router.get('/teachers', async (req, res) => {
  try {
    const { name, skill } = req.query;
    let query = {};
    if (name || skill) {
      query.$or = [];
      if (name) query.$or.push({ name: { $regex: name, $options: 'i' } });
      if (skill) query.$or.push({ skills: { $regex: skill, $options: 'i' } });
    }
    const teachers = await Teacher.find(query);
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




module.exports = router;
