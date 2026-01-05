const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock student data
const students = [
    { id: 'E001', name: 'Alice Johnson', department: 'Civil Engineering', gpa: 3.85 },
    { id: 'E002', name: 'Bob Smith', department: 'Mechanical Engineering', gpa: 3.72 },
    { id: 'E003', name: 'Carol White', department: 'Electrical Engineering', gpa: 3.95 },
    { id: 'E004', name: 'David Brown', department: 'Civil Engineering', gpa: 3.65 },
    { id: 'E005', name: 'Eve Davis', department: 'Chemical Engineering', gpa: 3.88 },
    { id: 'E006', name: 'Frank Wilson', department: 'Mechanical Engineering', gpa: 3.78 },
    { id: 'E007', name: 'Grace Lee', department: 'Electrical Engineering', gpa: 3.92 },
    { id: 'E008', name: 'Henry Chen', department: 'Chemical Engineering', gpa: 3.81 }
];

// API to get all students with GPA grouped by department
app.get('/api/students/gpa', (req, res) => {
    const groupedByDepartment = students.reduce((acc, student) => {
        if (!acc[student.department]) {
            acc[student.department] = [];
        }
        acc[student.department].push({
            id: student.id,
            name: student.name,
            gpa: student.gpa
        });
        return acc;
    }, {});

    res.json({
        success: true,
        data: groupedByDepartment
    });
});

// API to get individual student GPA by student ID
app.get('/api/students/:studentId', (req, res) => {
    const student = students.find(s => s.id === req.params.studentId);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: `Student with ID ${req.params.studentId} not found`
        });
    }

    res.json({
        success: true,
        data: student
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});