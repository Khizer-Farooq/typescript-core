"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_js_1 = require("./utils.js");
const students = [];
function addStudent(id, name, scores) {
    const newStudent = { id, name, scores };
    students.push(newStudent);
}
function displayStudents() {
    students.forEach((student) => {
        const avg = (0, utils_js_1.calculateAverage)(student.scores);
        console.log(`${student.name} - Avg: ${avg.toFixed(2)}`);
    });
}
addStudent(1, "khizer", [85, 90, 78]);
addStudent(2, "Awais", [70, 80, 65]);
addStudent(3, "Hassan", [95, 92, 88]);
displayStudents();

const topStudent = (0, utils_js_1.getTopStudent)(students);
const lowestStudent = (0, utils_js_1.getLowestStudent)(students);
if (topStudent) {
    console.log(`Top Student: ${topStudent.name} with average score of ${(0, utils_js_1.calculateAverage)(topStudent.scores).toFixed(2)}`);
}
console.log(`Lowest Student: ${lowestStudent?.name} with average score of ${(0, utils_js_1.calculateAverage)(lowestStudent?.scores || []).toFixed(2)}`);
