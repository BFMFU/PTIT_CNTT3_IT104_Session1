for (let i = 0; i <= 5; i++) {
    console.log("Trong vòng lặp: \n", i);
}

console.log("Ngoài vòng lặp:", i); // Sẽ gây lỗi
// Biến khai báo bằng let chỉ có phạm vi trong khối lệnh của vòng lặp
// Do đó, không thể truy cập biến i bên ngoài vòng lặp