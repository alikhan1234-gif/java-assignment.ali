// ==========================================
// JavaScript Assignment - Arrays & Objects
// ==========================================


// Q1. Array

var colors = ["Red", "Blue", "Green", "Yellow"];

// Print the first color
console.log(colors[0]);

// Print the last color
console.log(colors[colors.length - 1]);

// Change "Blue" to "Black"
colors[1] = "Black";

// Print the updated array
console.log(colors);


// ==========================================
// Q2. Object
// ==========================================

var student = {
    name: "Ali",
    age: 20,
    city: "Karachi"
};

// Print the student's name
console.log(student.name);

// Print the city
console.log(student.city);

// Change the city to "Lahore"
student.city = "Lahore";

// Print the updated object
console.log(student);


// ==========================================
// Q3. Array of Objects
// ==========================================

var students = [
    {
        name: "Ali",
        marks: 70,
        atten: true
    },
    {
        name: "Ahmed",
        marks: 50,
        atten: false
    },
    {
        name: "Zubair",
        marks: 90,
        atten: true
    }
];

// 1. Print Ali's marks
console.log(students[0].marks);

// 2. Print Ahmed's attendance
console.log(students[1].atten);

// 3. Change Zubair's marks to 95
students[2].marks = 95;

// 4. Change Ahmed's attendance to true
students[1].atten = true;

// 5. Print the updated array
console.log(students);


// ==========================================
// Q4. Loop
// ==========================================

// Print all student names using a for loop
for (var i = 0; i < students.length; i++) {
    console.log(students[i].name);
}


// Print all student marks using a for loop
for (var i = 0; i < students.length; i++) {
    console.log(students[i].marks);
}


// Print all student details
for (var i = 0; i < students.length; i++) {
    console.log(
        students[i].name + " - " +
        students[i].marks + " - " +
        students[i].atten
    );
}


// ==========================================
// Bonus Question
// ==========================================

// Find the total marks
var totalMarks = 0;

for (var i = 0; i < students.length; i++) {
    totalMarks = totalMarks + students[i].marks;
}

console.log("Total Marks: " + totalMarks);


// Find the average marks
var averageMarks = totalMarks / students.length;

console.log("Average Marks: " + averageMarks);


// Increase every student's marks by 5
for (var i = 0; i < students.length; i++) {
    students[i].marks = students[i].marks + 5;
}


// Print the updated array
console.log(students);