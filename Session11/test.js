let students = [
    { id:1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id:2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id:3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id:4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id:5, name: "hOÀNG Văn E", score: 3.8, gender: "Nam" },
];

function scores(students) {
    let names = students.filter(students => students.score >= 8.0);
    console.log("Sinh viên có điểm số >=8", names);
    
};
scores(students);
function student(students) {
    let number = students.some(students => students.score < 4.0);
    console.log("Có sinh viên yếu", number);  
};
student(students);

