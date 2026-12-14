# MongoDB Fundamentals — Placement Revision Notes

## 1. What is MongoDB?

MongoDB is a **NoSQL document-oriented database**. It stores BSON documents that resemble JavaScript objects and groups them into collections.

### Why use a database instead of a JSON file?

| JSON file | MongoDB |
|---|---|
| Read and parse file manually | Query documents directly |
| Rewrite full array to persist changes | Modify individual documents |
| Manual numeric ID generation | Default automatically generated ObjectId |
| Concurrent writes can lose updates | Database handles concurrent operations |
| Suitable for small practice tasks | Suitable for many real-world applications |

MongoDB is not universally better than SQL; choose a database according to data relationships and access patterns.

---

## 2. Database, Collection and Document

```text
bookstore (database)
├── books (collection)
│   ├── document 1
│   └── document 2
├── users (collection)
└── orders (collection)
```

### Example document

```js
{
    _id: ObjectId("507f1f77bcf86cd799439011"),
    title: "Node.js Basics",
    price: 300,
    available: true
}
```

| Relational SQL | MongoDB |
|---|---|
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary key | _id |
| Typically predefined schema | Flexible document schema |

**BSON** is MongoDB's binary document representation. It supports types beyond ordinary JSON, including dates and ObjectIds.

---

## 3. Important MongoDB Tools

| Tool | Role |
|---|---|
| mongod | Database server process |
| mongosh | Interactive database shell |
| Compass | Graphical database interface |
| Atlas | Cloud-hosted MongoDB service |
| Mongoose | Node.js library for schema-based modeling and MongoDB access |

> **Placement point:** MongoDB is the database. Mongoose is a library that communicates with it through the Node.js driver.

---

## 4. My Local Setup — Ubuntu

Verified in my terminal: Ubuntu 26.04.1, MongoDB 9.0.9, mongosh 2.14.4.

### Terminal commands

```bash
mongod --version
mongosh --version
sudo systemctl start mongod
sudo systemctl status mongod
sudo systemctl enable mongod
mongosh
```

enable configures automatic startup; start launches the service now.

### Inside mongosh

```js
db.runCommand({ ping: 1 })
```

Expected:

```js
{ ok: 1 }
```

Local connection: mongodb://127.0.0.1:27017

### Startup warnings

XFS and memory tuning warnings are not installation failures. Access control was disabled in the practice setup: keep it restricted to localhost, do not expose port 27017 publicly, and configure authentication before shared or production use. No system tuning is required for these exercises.

---

## 5. Navigating Databases

| Command | Purpose |
|---|---|
| show dbs | List visible databases |
| db | Current database |
| use bookstore | Switch database |
| show collections | List collections in current database |
| exit | Close mongosh |

Run shell commands separately. Selecting a new database does not necessarily create it on disk until data is inserted.

---

## 6. First Document and ObjectId

```js
use bookstore
```

```js
db.books.insertOne({
    title: "Node.js Basics",
    price: 300,
    author: "John",
    available: true
})
```

Illustrative output:

```js
{
    acknowledged: true,
    insertedId: ObjectId("507f1f77bcf86cd799439011")
}
```

MongoDB requires a unique _id within a collection and normally generates an ObjectId if omitted. Your generated ID will differ.

```js
db.books.find()
```

Find a document by ObjectId (replace the example ID with the actual value):

```js
db.books.findOne({
    _id: ObjectId("507f1f77bcf86cd799439011")
})
```

---

## 7. Basic CRUD Preview

```js
db.books.insertOne({ title: "Express", price: 400 })
db.books.find({ price: 400 })
db.books.updateOne({ title: "Express" }, { $set: { price: 450 } })
db.books.deleteOne({ title: "Express" })
```

Detailed CRUD, filtering and pagination are in [02-crud-and-query-operators.md](02-crud-and-query-operators.md).

---

## 8. My Actual Mistakes

- Reopened mongosh without switching databases, then inserted five records into test rather than bookstore. Check the prompt or run db before inserting.
- Previously generated numeric IDs using array length + 1 in JSON storage, which could duplicate IDs after deletion. MongoDB's default ObjectId avoids that manual calculation.
- Attempted to put show dbs and show collections together; collection output was not visible. Run commands separately.

---

## 9. Placement Questions

1. What is a document-oriented database?
2. Difference between database, collection and document?
3. What is BSON?
4. Difference between mongod, mongosh and Mongoose?
5. What is ObjectId and why is _id required?

Official documentation: https://www.mongodb.com/docs/
