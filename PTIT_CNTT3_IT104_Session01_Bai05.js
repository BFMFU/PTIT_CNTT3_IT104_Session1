const response = {
    data: {
        id: 1,
        title: "Destructuring in JavaScript",
        author: {
            name: "Dev",
            email: "Dev@gmail.com",
        },
    },
};

// Hàm nhận tham số destructured
function extractData({ data }) {
    const { title, author } = data;
    const { name: authorName, email: authorEmail } = author;

    console.log("title:", title);
    console.log("authorName:", authorName);
    console.log("authorEmail:", authorEmail);
}

// Gọi hàm
extractData(response);
