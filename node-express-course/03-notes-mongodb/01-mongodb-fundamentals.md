# MongoDB Fundamentals

## 1. Database, collection and document
**What:** MongoDB is a document-oriented NoSQL database that stores BSON documents in collections.
**Why:** Query and update records without manually reading and rewriting a JSON file.
**Syntax:** `db.collection.method()`
**Example:** `db.books.find()`
**My mistakes:** None recorded for this lesson yet.

## 2. MongoDB tools
**What:** mongod is the server; mongosh is the interactive shell; Compass is a GUI; Atlas is a hosted database service; Mongoose is a Node.js modeling library.
**Why:** Understand which tool performs each role.
**Syntax:** `mongosh` in the terminal, then `use bookstore` inside the shell.
**Example:** `show collections`
**My mistakes:** None recorded yet.

## 3. Document IDs
**What:** MongoDB requires a unique _id in each collection. An ObjectId is normally generated if no _id is supplied.
**Why:** Identify individual documents without manually calculating max ID + 1.
**Syntax:** `ObjectId("507f1f77bcf86cd799439011")`
**Example:** `db.books.findOne({_id: ObjectId("507f1f77bcf86cd799439011")})`
**My mistakes:** Previously used array length + 1 for numeric IDs in JSON storage; MongoDB's default ID generation avoids that problem.

## 4. Create and read
**What:** Insert documents and retrieve matching documents.
**Why:** Store and query data.
**Syntax:** `insertOne(document)`, `insertMany([documents])`, `find(filter)`, `findOne(filter)`.
**Example:** `db.books.insertOne({title: "Node.js Basics", price: 300})`; `db.books.find({price: 300})`.
**My mistakes:** None recorded yet.

## 5. Update and delete
**What:** Modify or remove documents matching a filter.
**Why:** Persist changes to individual documents.
**Syntax:** `updateOne(filter, {$set: fields})`, `deleteOne(filter)`.
**Example:** `db.books.updateOne({title: "Node.js Basics"}, {$set: {price: 350}})`; `db.books.deleteOne({title: "Node.js Basics"})`.
**My mistakes:** None recorded yet.

Official reference: https://www.mongodb.com/docs/mongodb-shell/crud/
