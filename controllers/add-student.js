const fs = require('fs')


const addStudent = (req, res) => {
    return res.render('add-student', { message: "enter the new student" });
}

const addStudentPost = (req, res) => {
    const { firstname, lastname, age, email, states, course } = req.body;

    if (!firstname || !lastname || !age || !email || !states || !course) {
        return res.render('add-student', { message: "All fields are required" });
    }

    fs.writeFileSync('../data/students.json', JSON.stringify({ firstname, lastname, age, email, states, course }));

    if (fs.existsSync('../data/students.json')) {
        return res.render('add-student', { message: "Student added successfully" });
    }
    else {
        return res.render('add-student', { message: "Failed to add student" });
    }
}


const getStudents = (req, res) => {
    const studentsPath = '../data/students.json';
    const students = JSON.parse(fs.readFileSync(studentsPath, 'utf-8'));
    let student = students.find(item => item.firstname === students.firstname); // example condition

if (student) {
    student = {firstname: student.firstname,lastname: student.lastname,email: student.email};
}

console.log(student);
    res.render('view-students', { students });
}


module.exports = { addStudent, addStudentPost, getStudents };