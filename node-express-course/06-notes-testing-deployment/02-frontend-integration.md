# Frontend Integration with Express — Placement Revision Notes

## 1. Request Flow

```text
HTML form → JavaScript fetch → Express route → Database
          ← JSON response ← Controller
```

Begin with plain HTML and JavaScript. No React required for the backend learning project.

## 2. Static Files

```js
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));
```

Create public/index.html. Serve same origin to avoid unnecessary CORS configuration.

## 3. GET with fetch()

```js
async function loadBooks() {
    const res = await fetch("/api/books?page=1&limit=5");
    if (!res.ok) throw new Error("Request failed");
    const body = await res.json();
    const list = document.querySelector("#books");
    list.replaceChildren();
    for (const book of body.data) {
        const li = document.createElement("li");
        li.textContent = book.title + " — ₹" + book.price;
        list.append(li);
    }
}
```

Requires a list element with id books and the paginated Book API. textContent safely displays untrusted strings.

## 4. POST JSON

```js
async function addBook(title, price) {
    const res = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, price })
    });
    if (!res.ok) throw new Error("Could not create book");
    return res.json();
}
```

fetch rejects on network errors but does not reject merely because status is 400 or 500; check res.ok.

## 5. Login and Protected Requests

For this learning example, hold the short-lived bearer token in a JavaScript variable:

```js
let token;
async function login(email, password) {
    const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error("Login failed");
    token = (await res.json()).token;
}

async function loadExpenses() {
    const res = await fetch("/api/expenses", {
        headers: { Authorization: "Bearer " + token }
    });
    if (res.status === 401) {
        token = undefined;
        throw new Error("Please login again");
    }
    if (!res.ok) throw new Error("Request failed");
    return res.json();
}
```

Token disappears on reload by design. For real browser authentication, design secure session/cookie handling and CSRF defenses. Never put passwords in URLs.

## 6. EJS — Server-Side Rendering (Optional)

```bash
npm install ejs
```

```js
app.set("view engine", "ejs");
app.get("/books-view", async (req, res, next) => {
    try {
        const books = await Book.find().limit(20);
        res.render("books", { books });
    } catch (err) { next(err); }
});
```

views/books.ejs:

```html
<ul>
<% books.forEach(book => { %>
    <li><%= book.title %></li>
<% }) %>
</ul>
```

<%= escapes output; avoid unescaped <%- for user content. Use EJS or fetch-based UI as needed, not both just for the sake of learning.

## 7. Practice

Build a simple expense list, login form, add-expense form, delete button and error message. Handle 204 without calling response.json(). Show loading state and disable duplicate submissions.

Interview: CSR vs SSR? fetch vs HTTP errors? Why textContent? When is CORS required? Why handle empty response bodies?

**My mistakes:** Future integration lesson pending.
