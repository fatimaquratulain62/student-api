
const CreateStudentDto = require("../dto/createStudent.dto");

const students = [
    {
        id: 1,
        name: "Ali",
        age: 20,
       
    }
];

const getStudents = (req, res) => {
    res.json(students);
};

const createStudent = (req, res) => {

    const dto = new CreateStudentDto(
        req.body.name,
        req.body.age,
        
    );

    students.push({
        id: students.length + 1,
        ...dto
    });

    res.status(201).json(dto);
};

module.exports = {
    getStudents,
    createStudent
};