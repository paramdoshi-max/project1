const students = [
    { id: "S01", name: "prem", marks: 90 },
    { id: "S02", name: "param", marks: 49 },
    { id: "S03", name: "sujal", marks: 81 },
    { id: "S04", name: "jenish", marks: 45 },
    { id: "S05", name: "karan", marks: 99 },
    { id: "S06", name: "aayush", marks: 20 }
];


const search = students.find(s => s.id === "S03");
console.log("Search Student:", search);

const passed = students.filter(s => s.marks > 70);
console.log("Students Above 70:", passed);

const failed = students.some(s => s.marks < 35);
console.log("Any Student Failed?", failed);


const allPassed = students.every(s => s.marks >= 35);
console.log("All Students Passed?", allPassed);


const ranking = students.sort((a, b) => b.marks - a.marks);
console.log("Students Ranking:", ranking);24