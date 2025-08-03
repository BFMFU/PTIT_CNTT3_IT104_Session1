// Tạo mảng sinh viên
const students = [
  { id: 1, name: "Nguyễn A" },
  { id: 2, name: "Trần B" }
];

// In lời chào bằng Template String
students.forEach(student => {
  console.log(`Xin chào ${student.name}! Mã số: ${student.id}.`);
});