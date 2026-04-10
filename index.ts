import { Student } from "./types.js";
import { calculateAverage, getTopStudent, getLowestStudent } from "./utils.js";


const students:Student[] = [];

function addStudent(id:number,name:string,scores:number[]):void{
        const newStudent:Student = {id,name,scores};
        students.push(newStudent);
}

function displayStudents(): void {
  students.forEach((student) => {
    const avg = calculateAverage(student.scores);
    console.log(`${student.name} - Avg: ${avg.toFixed(2)}`);
  });
}
addStudent(1,"khizer",[85,90,78]);
addStudent(2,"Awais",[70,80,65]);
addStudent(3,"Hassan",[95,92,88]);
displayStudents();

const topStudent = getTopStudent(students);
const lowestStudent = getLowestStudent(students);

if(topStudent){
    console.log(`Top Student: ${topStudent.name} with average score of ${calculateAverage(topStudent.scores).toFixed(2)}`);
}
console.log(`Lowest Student: ${lowestStudent?.name} with average score of ${calculateAverage(lowestStudent?.scores || []).toFixed(2)}`);