// Task 1: Greeting User
let userName = prompt("Enter your name:");
let userAge = prompt("Enter your age:");

alert("Welcome, " + userName + "!");
console.log("Name: " + userName + ", Age: " + userAge);

// Task 2: Student Grade
function checkGrade(marks) {
    if (marks >= 80) {
        console.log("A Grade");
    } else if (marks >= 70 && marks <= 79) {
        console.log("B Grade");
    } else if (marks >= 60 && marks <= 69) {
        console.log("C Grade");
    } else if (marks >= 50 && marks <= 59) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
}

// Testing Task 2
checkGrade(85);
checkGrade(72);
checkGrade(45);

// Task 3: Even Numbers
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Task 4: Reverse Counting
let count = 10;
while (count >= 1) {
    console.log(count);
    count--;
}

// Task 5: Array Operations
let studentsArray = ["Ali", "Ahmed", "Sara", "Zain"];
studentsArray.push("Fatima");
studentsArray.shift();
studentsArray.unshift("Usman");
studentsArray.pop();
console.log(studentsArray);

// Task 6: Slice and Splice
let numbers = [10, 20, 30, 40, 50, 60];
let slicedArray = numbers.slice(1, 4);
numbers.splice(2, 2);
console.log("Sliced:", slicedArray);
console.log("Original:", numbers);

// Task 7: Object
let student = {
    name: "Taha Yaseen",
    age: 18,
    city: "Karachi",
    course: "Web Development"
};
console.log(student.name);
console.log(student.city);

// Task 8: Array of Objects
let studentsList = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 92 },
    { name: "Ahmed", marks: 65 },
    { name: "Zain", marks: 50 }
];

// Part A: map()
let studentNames = studentsList.map(function(st) {
    return st.name;
});
console.log(studentNames);

// Part B: forEach()
studentsList.forEach(function(st) {
    console.log(st.name + " scored " + st.marks + " marks.");
});

// Bonus Challenge
function findTopper(students) {
    let topper = students[0];
    for (let i = 1; i < students.length; i++) {
        if (students[i].marks > topper.marks) {
            topper = students[i];
        }
    }
    console.log("Topper: " + topper.name);
    console.log("Marks: " + topper.marks);
}

findTopper(studentsList);