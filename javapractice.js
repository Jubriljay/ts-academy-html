let students = ["David", "Sarah", "Super jay", "John"];

let foundStudents = students.find(function(student) {
    return student === "Super jay";
});

console.log(foundStudents);
