function createUser(name, age = 18, role = "user") {
    return {
        name,
        age,
        role
    };
}
console.log(createUser("Alice", 25, "admin"));
// { name: 'Alice', age: 25, role: 'admin' }

console.log(createUser("Bob"));
// { name: 'Bob', age: 18, role: 'user' }

console.log(createUser("Charlie", 30));
// { name: 'Charlie', age: 30, role: 'user' }
