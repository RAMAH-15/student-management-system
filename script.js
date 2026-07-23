let students = [];
function addStudent() {
    let regNum = prompt("Enter student registration Number:");
    let name = prompt("enter student name:");
    let age = prompt("enter student age:");

    let student = {
        regNum: regNum,
        name: name,
        age: age
    };
    students.push(student);
    console.console.log("student added successfully!");   
}
function viewStudents() {
    if (students. length === 0) { 
        console.log("No registered students found.");
        return;
    }

    console.log("---Registered students list---");
    students.forEach((students,index) =>{
        console.log(`${index + 1}.reg: ${student.regNum} | Name: ${student.name} | Age: ${student.age}`);

    });
}

function searchStudent() {
    let searchReg = prompt("Enter Registration Number to search:");

    let foundStudent = students.find(student => student.regNum === searchReg);

    if (foundStudent) {
        console.log("---Student Found ---");
        console.log(`Reg: ${foundStudent.regNum} | Name: ${foundStudent.name} | Age: ${foundStudent.age}`);
    } else {
        console.log("Student not found.");

    }
}

function deleteStudent() {
    let deleteReg = prompt("Enter Registration Number to delete:");
    
    let initialLength = students.length;
    students = students.filter(student => student.regNum !== deleteReg);

    if (students.length < initialLength) {
        console.log("Student record deleted successfully.");
    } else {
        console.log("Student not found.");
    }
}

function startApp() {
    let running = true;

    while (running) {
        let choice = prompt(
            "Select an option:\n" +
            "1. Add Student\n" +
            "2. View All Students\n" +
            "3. Search Student\n" +
            "4. Delete Student\n" +
            "5. Exit"
        );

        switch (choice) {
            case "1":
                addStudent();
                break;
            case "2":
                viewStudents();
                break;
            case "3":
                searchStudent();
                break;
            case "4":
                deleteStudent();
                break;
            case "5":
                running = false;
                console.log("Application closed.");
                break;
            default:
                console.log("Invalid option, try again.");
        }
    }
}

startApp();