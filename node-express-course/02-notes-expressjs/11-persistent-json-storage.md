# Persistent JSON Storage — Placement Revision Notes

## 1. What is Persistent Storage?

**Persistent storage** keeps data after the server stops or restarts. An ordinary JavaScript array lives in memory and loses its contents when the process exits.

| In-memory array | JSON file |
|---|---|
| Lost on restart | Survives restart |
| No disk I/O | Requires reading and writing |
| Suitable for temporary data | Suitable for small learning projects |

---

## 2. Project Structure

```text
persistent-storage/
├── index.js
├── Routes/
│   └── bookRoutes.js
├── Controllers/
│   └── bookController.js
├── utils/
│   └── bookStorage.js
└── data/
    └── books.json
```

Illustrative structure: use your actual filenames and exact directory capitalization on Ubuntu.

```text
HTTP request → Router → Controller → Storage utility → JSON file
HTTP response ← Controller ← Storage utility
```

- **Router:** Maps HTTP methods and paths to controllers.
- **Controller:** Validates input, calls storage functions and sends HTTP responses.
- **Storage utility:** Reads and writes data; does not handle req/res.
- **JSON file:** Contains the actual persistent data.

---

## 3. Reading JSON — getBooks()

**Why?** Read the latest saved data before performing an operation.

```js
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/books.json");

async function getBooks() {
    const text = await fs.readFile(filePath, "utf8");
    return JSON.parse(text);
}
```

### How it works

| Expression | Result |
|---|---|
| fs.readFile(filePath, "utf8") | Promise |
| await fs.readFile(filePath, "utf8") | JSON text |
| JSON.parse(text) | JavaScript value (array in this project) |

Initialize data/books.json with a valid array, such as `[]`, if creating a new practice project. Do not overwrite existing data.

> **Important:** Declare the path at module level so both reading and writing functions can access it.

---

## 4. Writing JSON — saveBooks()

```js
async function saveBooks(books) {
    await fs.writeFile(
        filePath,
        JSON.stringify(books, null, 2)
    );
}

module.exports = { getBooks, saveBooks };
```

### JSON.parse() vs JSON.stringify()

| Method | Conversion |
|---|---|
| JSON.parse() | JSON string → JavaScript value |
| JSON.stringify() | JavaScript value → JSON string |

The arguments null and 2 make the saved JSON readable with two-space indentation.

```js
const books = await getBooks();
books.push({ id: 1, title: "Node.js", price: 300 });
await saveBooks(books);
```

Do not use appendFile() to append a standalone object to a JSON array file; it may make the file invalid JSON.

---

## 5. ID Generation

Array length is not a reliable ID generator after deletions.

```js
const books = [{ id: 1 }, { id: 4 }, { id: 7 }];

console.log(books.length + 1); // 4 — duplicate!
const id = Math.max(0, ...books.map(book => book.id)) + 1;
console.log(id); // 8
```

### Alternative using a loop

```js
let maxId = 0;
for (const book of books) {
    if (book.id > maxId) maxId = book.id;
}
const nextId = maxId + 1;
```

This avoids collisions with current records in sequential practice; it can reuse a deleted highest ID and is not concurrency-safe.

---

## 6. Using Storage in Controllers

### Retrieve all books

```js
async function getAllBooks(req, res, next) {
    try {
        const books = await getBooks();
        res.status(200).json(books);
    } catch (err) {
        return next(err);
    }
}
```

### Create a book (after validation)

```js
const books = await getBooks();
const id = Math.max(0, ...books.map(b => b.id)) + 1;
const book = { id, title: title.trim(), price };
books.push(book);
await saveBooks(books);
res.status(201).json(book);
```

### Delete a book (after confirming it exists)

```js
const remaining = books.filter(book => book.id !== id);
await saveBooks(remaining);
res.status(200).json({ msg: "Book deleted successfully" });
```

> **Placement point:** Wait for the write to finish before reporting success. Let storage errors propagate to the controller; forward them to centralized error middleware.

---

## 7. My Actual Mistakes and Corrections

| Mistake | Correction |
|---|---|
| await getBooks (missing parentheses) | await getBooks() |
| Forgot await on readFile/getBooks | Await the Promise before using the array |
| Path declared inside getBooks | Shared module-level path |
| Missing .json or incorrect relative path | path.join(__dirname, "../data/books.json") |
| Used undeclared old instead of books parameter | Serialize the supplied books |
| Redundant read inside saveBooks | Write the supplied data directly |
| Forgot await saveBooks/writeFile | Await writes before responding |
| Used length + 1 or incremented inside max loop | Calculate maximum first, then add 1 |
| Used i.id when i was an index | Use books[i].id or for...of |
| Called a controller rather than storage utility | Call getBooks() |
| Reassigned a const array variable | Use let or a new variable |
| Logged/swallowed errors in catch | Rethrow or let errors propagate |
| Returned full array after POST | Return the newly created book with 201 |

### Function reference vs invocation

```js
getBooks         // function reference
getBooks()       // Promise
await getBooks() // resolved array
```

---

## 8. Placement Questions

1. What is persistent storage?
2. Why do we use fs/promises in Express?
3. Difference between JSON.parse() and JSON.stringify()?
4. Why await saveBooks() before sending a response?
5. Why can simultaneous read-modify-write requests lose changes?

**Limitation:** This learning project assumes a valid JSON array and sequential writes. A database is a better choice for concurrent application data.
