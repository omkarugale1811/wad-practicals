const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model('Student', studentSchema);


// CREATE API
app.post('/add', async (req, res) => {
    const student = new Student(req.body);

    await student.save();

    res.send('Student Added');
});


// READ API
app.get('/get', async (req, res) => {

    const students = await Student.find();

    res.json(students);
});


// UPDATE API
app.put('/update/:id', async (req, res) => {

    await Student.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.send('Student Updated');
});


// DELETE API
app.delete('/delete/:id', async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.send('Student Deleted');
});


// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});