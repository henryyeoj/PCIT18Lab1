const express = require('express');
const router = express.Router();



let students = [
    { id: 1, firstname: 'Henry', lastname: 'Dela Cruz', course: 'BSIT', year_level: 2, section: 'A', gender: 'Male' },
    { id: 2, firstname: 'Angela', lastname: 'Reyes', course: 'BSCS', year_level: 3, section: 'B', gender: 'Female' },
    { id: 3, firstname: 'Luis', lastname: 'Torres', course: 'BSIS', year_level: 1, section: 'A', gender: 'Male' }
];

router.get('/', (req, res) => {
    res.json(students);
});

router.get('/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json(student);
});

router.post('/', (req, res) => {
    const {id, firstname, lastname, course, year_level, section, gender} = req.body;
    
    const newStudent = {
        id,
        firstname,
        lastname,
        course,
        year_level,
        section,
        gender
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

module.exports = router;