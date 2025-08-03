function sumArrays(...arrays) {
    const result = arrays.map(arr => {
        if (!Array.isArray(arr)) return 0; // Bảo vệ: nếu không phải mảng, trả về 0
        return arr.reduce((sum, val) => sum + val, 0);
    });
    return result;
}
console.log(sumArrays([1, 2, 3], [4, 5], [6]));

console.log(sumArrays([10, 20], [], [1, 1, 1]));
