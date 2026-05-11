const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    course: String
});

const Student = mongoose.model('Student', studentSchema);

// API to Add Student
app.post('/addStudent', async (req, res) => {

    const student = new Student(req.body);

    await student.save();

    res.send('Student Added');
});

// API to Get Students
app.get('/students', async (req, res) => {

    const students = await Student.find();

    res.json(students);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});