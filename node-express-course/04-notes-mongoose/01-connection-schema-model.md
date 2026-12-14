# Mongoose Connection, Schema and Model — Placement Revision Notes

## 1. What is Mongoose?

Mongoose is an Object Document Mapper (ODM) for Node.js and MongoDB. It adds schemas, models, casting and validation around database access.

| MongoDB | Mongoose |
|---|---|
| Database server | Node.js library |
| Stores BSON | Maps application objects to documents |
| mongosh for shell practice | JavaScript model methods inside Express |

## 2. Set Up a New Project

Keep the existing JSON Book API intact. Create a separate practice directory.

```bash
mkdir -p ~/my-backend-projects/recovery/mongoose-book-api
cd ~/my-backend-projects/recovery/mongoose-book-api
npm init -y
npm install express mongoose dotenv
```

Use CommonJS consistently. Add scripts start = node index.js and dev = node --watch index.js in package.json.

Create .gitignore containing node_modules/ and .env. Create .env locally and commit only .env.example with placeholders.

```dotenv
PORT=8000
MONGODB_URI=mongodb://127.0.0.1:27017/bookstore_api
```

Use a new database name so earlier shell exercises are preserved.

---

## 3. Database Connection

config/db.js:

```js
const mongoose = require("mongoose");

async function connectDB() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing");
    }
    await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB connected");
}

module.exports = connectDB;
```

index.js:

```js
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();
app.use(express.json({ limit: "100kb" }));
app.get("/health", (req, res) => res.json({ ok: true }));

async function start() {
    await connectDB();
    app.listen(process.env.PORT || 8000, () => {
        console.log("Server started");
    });
}

start().catch(err => {
    console.error("Startup failed:", err.message);
    process.exit(1);
});
```

### Execution flow

```text
Load environment → Connect database → Start HTTP server
                         ↓ failure
                      Exit with error
```

Never start listening before the initial database connection succeeds. Do not reconnect for every request.

---

## 4. Schema vs Model vs Document

models/Book.js:

```js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true, maxlength: 200 },
    price: { type: Number, required: true, min: 0.01 },
    available: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);
```

| Term | Meaning |
|---|---|
| Schema | Structure, types, rules and options |
| Model | Constructor and database query interface |
| Document | One model instance representing a record |

timestamps adds createdAt and updatedAt. Mongoose commonly maps Book to the books collection.

### Create and save

```js
const Book = require("./models/Book");
const book = new Book({ title: "Express", price: 400 });
await book.save();
// Or: await Book.create({ title: "Express", price: 400 });
```

Use inside an async function after connecting.

---

## 5. Troubleshooting

| Symptom | Check |
|---|---|
| ECONNREFUSED | systemctl status mongod; URI and port |
| Module not found | npm install in correct project |
| Server port in use | Stop previous server or choose another port |
| Empty collection | Confirm database name and collection |
| Stale behavior | Save files; use npm run dev |

## 6. Practice and Placement

Build the connection and Book model independently. Create two books with a temporary script and inspect them in mongosh. Confirm an invalid negative price fails validation. Disconnect after a standalone script using mongoose.disconnect().

Interview: ODM vs database? Schema vs model? Why await connect()? Why use environment variables?

**My mistakes to revisit:** Previously forgot await and function parentheses, and used the wrong database in mongosh. New Mongoose mistakes are not assessed yet.

References: https://mongoosejs.com/docs/connections.html ; https://mongoosejs.com/docs/guide.html
