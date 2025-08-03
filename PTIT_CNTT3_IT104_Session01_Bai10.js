function groupAnagrams(strings) {
    const groups = {};

    for (let str of strings) {
        // Sắp xếp các ký tự để làm "khóa nhóm"
        const key = str.split('').sort().join('');

        // Nhóm chuỗi theo key
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(str);
    }

    // Trả về danh sách các nhóm (mảng các mảng)
    return Object.values(groups);
}

const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
const result = groupAnagrams(words);
console.log(result);

