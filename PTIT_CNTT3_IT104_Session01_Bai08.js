function insertArrayAtPosition(arr1, arr2, position) {
    if (position < 0 || position > arr1.length) {
        console.log("Vị trí chèn không hợp lệ!");
        return;
    }

    const result = [
        ...arr1.slice(0, position),
        ...arr2,
        ...arr1.slice(position)
    ];

    console.log("Mảng sau khi chèn:", result);
    return result;
}

insertArrayAtPosition([1, 2, 3, 4], ['a', 'b'], 2);

insertArrayAtPosition([10, 20], [99], 0);

insertArrayAtPosition([1, 2, 3], [9, 8], 5);
