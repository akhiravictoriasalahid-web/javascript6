let library = [];
let running = true;

function addBook() {
    const title = prompt("Enter book title:");
    const author = prompt("Enter book author:");

    const book = {
        title: title,
        author: author,
        isRead: false
    };

    library.push(book);
    alert("Book added!");
}

function listBooks() {
    if (library.length === 0) {
        console.log("No books in the library.");
        return;
    }

    let message = "Your Books:\n";
    library.forEach((book, index) => {
        message += `${index + 1}. ${book.title} by ${book.author} - ${book.isRead ? "Read" : "Not Read"}\n`;
    });
    console.log(message);
    alert(message);
}

function markAsRead(title) {
    let found = false;

    library.forEach(book => {
        if (book.title.toLowerCase() === title.toLowerCase()) {
            book.isRead = true;
            found = true;
        }
    });

    if (found) {
        alert("Book marked as read");
    } else {
        alert("Book not found.");
    }
}

while (running) {
    const choice = prompt(`
        Book Tracker
        1. Add Books
        2. List Books
        3. Mark Book as Read
        4. Exit
        Enter your choice:`)

    switch (choice) {
        case "1":
            addBook();
            break;
        case "2":
            listBooks();
            break;
        case "3":
            const title = prompt("Enter the title of the book to mark as read:");
            markAsRead(title);
            break;
        case "4":
            running = false;
            alert("Goodbye!")
            break;
        default:
            alert("Invalid choice.")    
    }    
}