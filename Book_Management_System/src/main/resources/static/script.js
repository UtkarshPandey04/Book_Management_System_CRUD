const API_URL = "http://localhost:5000/api/books";
const modal = new bootstrap.Modal(document.getElementById('bookModal'));

document.addEventListener("DOMContentLoaded", loadBooks);

// Load books
function loadBooks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const tableBody = document.getElementById("bookTableBody");
            tableBody.innerHTML = "";

            data.forEach(book => {
                tableBody.innerHTML += `
                    <tr>
                        <td>${book.id}</td>
                        <td>${book.title}</td>
                        <td>${book.author}</td>
                        <td>₹ ${book.price}</td>
                        <td>
                            <button class="btn btn-sm btn-warning me-1"
                                onclick="editBook(${book.id}, '${book.title}', '${book.author}', ${book.price})">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger"
                                onclick="deleteBook(${book.id})">
                                <i class="bi bi-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add or Update
function addOrUpdateBook() {
    const id = document.getElementById("bookId").value;
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const price = document.getElementById("price").value;

    const book = { title, author, price };

    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    }).then(() => {
        resetForm();
        modal.hide();
        loadBooks();
    });
}

// Edit
function editBook(id, title, author, price) {
    document.getElementById("bookId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("author").value = author;
    document.getElementById("price").value = price;
    modal.show();
}

// Delete
function deleteBook(id) {
    if (confirm("Delete this book?")) {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })
            .then(() => loadBooks());
    }
}

// Reset
function resetForm() {
    document.getElementById("bookId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("price").value = "";
}
