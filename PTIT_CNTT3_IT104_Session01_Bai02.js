const a = 5;
const arr = [1, 2, 3];

// Thử thay đổi giá trị biến số nguyên
a = 10; // Lỗi

// Thêm phần tử mới vào mảng
arr.push(4); // Hợp lệ

console.log("arr sau khi push:", arr);

// Vì `a` là hằng số, nên không thể thay đổi giá trị của nó
// Tuy nhiên, mảng `arr` có thể thay đổi nội dung của nó vì nó là một đối tượng tham chiếu