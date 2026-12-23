let stu = [
    { name: "Rahul", marks: 80 },
    { name: "Priya", marks: 35 },
    { name: "Amit", marks: 65 },
    { name: "Neha", marks: 25 },
    { name: "Raj", marks: 90 }
];

let results = stu.map(stu => {
    return {
        name: stu.name,
        marks: stu.marks,
        status: stu.marks >= 40 ? "Pass" : "Fail"
    };
});