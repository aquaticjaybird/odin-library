const myLibrary = [];

function Book(title, author, pages, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = id;
    this.isRead = false;
}

function addBookToLibrary(title, author, pages) {
    const newBook = new Book(title, author, pages);
    newBook.id = crypto.randomUUID();
    myLibrary.push(newBook);
    return newBook;
}

function removeIdFromLibrary(id) {
    index = myLibrary.findIndex((item) => id === item.id);
    myLibrary.splice(index, 1);
}

function toggleIdReadStatus(id) {
    book = myLibrary.find((item) => id === item.id);
    book.isRead = !book.isRead;
}
const mainElement = document.querySelector("main");

function displayBooks() {
    while (mainElement.firstChild) {
        mainElement.removeChild(mainElement.firstChild);
    }
    for (book of myLibrary) {
        const bookArticle = document.createElement("article");
        const bookTitleHeading = document.createElement("h2");
        const bookAuthorPara = document.createElement("p");
        const bookPagesPara = document.createElement("p");
        const bookIsReadPara = document.createElement("p");

        bookArticle.dataset.id = book.id;
        bookTitleHeading.textContent = book.title;
        bookAuthorPara.textContent = book.author;
        bookPagesPara.textContent = book.pages;
        bookIsReadPara.textContent = book.isRead ? "Yes" : "No";

        const removeBookBtn = document.createElement("button");
        const toggleReadBtn = document.createElement("button");

        removeBookBtn.textContent = "Remove Book";
        removeBookBtn.addEventListener("click", (event) => {
            removeIdFromLibrary(event.target.parentElement.dataset.id);
            displayBooks();
        }, { once: true });

        toggleReadBtn.textContent = "Read/Unread";
        toggleReadBtn.addEventListener("click", (event) => {
            toggleIdReadStatus(event.target.parentElement.dataset.id);
            displayBooks();
        })

        bookArticle.append(bookTitleHeading, bookAuthorPara, bookPagesPara,
            bookIsReadPara, removeBookBtn, toggleReadBtn
        );
        mainElement.append(bookArticle);
    }
}

const inputTitle = document.querySelector("#book-title");
const inputAuthor = document.querySelector("#book-author");
const inputPages = document.querySelector("#book-pages");
const bookForm = document.querySelector("form");

function handleFormSubmit() {
    addBookToLibrary(inputTitle.value, inputAuthor.value, inputPages.value);
    displayBooks();
}

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleFormSubmit();
})

const dialogElement = document.querySelector("dialog");
const openDialog = document.querySelector("body>button");
const closeDialog = document.querySelector("dialog>button");

openDialog.addEventListener("click", () => dialogElement.showModal());
closeDialog.addEventListener("click", () => dialogElement.close());

function addSampleBooks() {
    sampleBookArr = [
        {
            title: "Roadside Picnic",
            author: "Arkady Strugatsky and Boris Strugatsky",
            pages: 245
        },
        {
            title: "Around the World in Eighty Days",
            author: "Jules Verne",
            pages: 304
        },
        {
            title: "Dracula",
            author: "Bram Stoker",
            pages: 456
        },
        {
            title: "Alice's Adventures in Wonderland",
            author: "Lewis Carroll",
            pages: 192
        },
        {
            title: "Anna Karenina",
            author: "Leo Tolstoy",
            pages: 864
        },
        {
            title: "Our Mutual Friend",
            author: "Charles Dickens",
            pages: 928
        }
    ]
    for (book of sampleBookArr) {
        addBookToLibrary(book.title, book.author, book.pages);
    }
    displayBooks();
}

addSampleBooks();