# MongoDB CRUD and Query Operators — Placement Revision Notes

## 1. CRUD Operations

CRUD stands for **Create, Read, Update and Delete**. These are the four basic operations used to manage persistent data.

| Operation | Single document | Multiple documents |
|---|---|---|
| Create | `insertOne()` | `insertMany()` |
| Read | `findOne()` | `find()` |
| Update | `updateOne()` | `updateMany()` |
| Delete | `deleteOne()` | `deleteMany()` |

Before executing any command, check the current database:

```js
db
```

Run `use bookstore` to switch to bookstore, or `use test` to continue the existing practice dataset.

---

## 2. CREATE — Inserting Documents

### insertOne()

Inserts a single document into a collection.

```js
db.books.insertOne({
    title: "Node.js Basics",
    price: 300,
    available: true
})
```

Example output (the actual ObjectId will differ):

```js
{
    acknowledged: true,
    insertedId: ObjectId("507f1f77bcf86cd799439011")
}
```

- **acknowledged:** Whether the server acknowledged the write.
- **insertedId:** ID of the newly inserted document.
  
- ** WE ALSO INSERT FIELD, AS ARRAY OR NESTED DOC.
  ```js
  
  db.books.insertOne({
    title: "Node.js Basics",
    subject:["history","math","science"],
    address:{
              vill:"babhni",
              city:"bodhgaya"}})
  


### insertMany()

Inserts multiple documents in one operation.

```js
db.books.insertMany([
    { title: "Express Basics", price: 400, available: true },
    { title: "MongoDB Basics", price: 500, available: false }
])
```

The result contains acknowledged and insertedIds.

> **Placement Point:** MongoDB normally generates an ObjectId automatically if _id is omitted. Do not rerun insertion examples in an already populated practice collection unless you intend to add more documents.

---

## 3. READ — Retrieving Documents

### find()

Returns a cursor for all matching documents.

**Syntax:**

```js
db.collection.find({query}, {projection})
```

- **Query:** Specifies which documents to retrieve. An empty query (`{}`) matches all documents.
- **Projection:** Specifies which fields to include or exclude in the returned documents. For example, `{ _id: false, name: true }` includes `name` and excludes `_id`.

**Examples:**

```js
db.books.find()
db.books.find({ available: true })
db.books.find({ price: 500 })
```

### findOne()

Returns one matching document, or null if no document matches.

```js
db.books.findOne({ title: "Express Basics" })
```

### JavaScript vs MongoDB

| JavaScript | MongoDB |
|---|---|
| array.filter() returns an array | find() returns a cursor |
| array.find() returns a value or undefined | findOne() returns a document or null |

A cursor allows results to be retrieved in batches rather than requiring the entire result set to be loaded into application memory at once.

---

## 4. UPDATE — Modifying Documents

### updateOne()

Updates one matching document.

`updateOne(filter,update)`    

 $set:      to make an update
 
 $unset:    to remove update
 
```js
db.books.updateOne(
    { title: "Advanced Node.js" },
    { $set: { price: 800 } }
)
```

```text
First argument  → Filter: which document?
Second argument → Update: what should change?
```

| Before | After |
|---|---|
| price: 700 | price: 800 |

The $set operator changes the specified fields without replacing the entire document.

### updateMany()

Updates all matching documents.

```js
db.books.updateMany(
    { price: {$exists:false} }, // filter those docs , doesnt have price field
    { $set: { price:500 } }
)
```

Selected fields from the actual practice result:

```js
{
    acknowledged: true,
    matchedCount: 2,
    modifiedCount: 2,
    upsertedCount: 0
}
```

| Property | Meaning |
|---|---|
| matchedCount | Number of documents matching the filter |
| modifiedCount | Number of documents actually changed |
| upsertedCount | Number of documents inserted through upsert |

> **Interview:** matchedCount can be greater than modifiedCount when a matched document already has the requested value.

**Avoid deprecated update():** Prefer updateOne() or updateMany().

---

## 5. DELETE — Removing Documents

### deleteOne()

```js
db.books.deleteOne({ title: "Python Basics" })
```

Actual practice result:

```js
{ acknowledged: true, deletedCount: 1 }
```

### deleteMany()

```js
db.books.deleteMany({ available: false })
```

**Warning:** An empty filter in deleteMany({}) deletes every document in the collection. Preview the filter with find() before deleting. Only practise on your learning database.

---

## 6. My Practice Dataset

The four remaining documents in my test.books collection after the CRUD exercise:

| Title | Price (₹) | Available |
|---|---:|---|
| Express Basics | 400 | true |
| MongoDB Basics | 500 | true |
| JavaScript Basics | 250 | true |
| Advanced Node.js | 800 | true |

My original Node.js Basics document is in bookstore.books, a separate collection. The expected results below use the four-document test.books dataset.

---

## 7. Comparison Operators

Comparison operators allow MongoDB to filter data directly at the database level.

| Operator | Meaning |
|---|---|
| $gt | Greater than |
| $gte | Greater than or equal to |
| $lt | Less than |
| $lte | Less than or equal to |
| $eq | Equal to |
| $ne | Not equal to |
| $in | Matches any listed value |
| $nin | Does not match any listed value |

### Greater than — $gt

```js
db.books.find({ price: { $gt: 400 } })
```

Expected: MongoDB Basics (500), Advanced Node.js (800).

### Less than or equal — $lte

```js
db.books.find({ price: { $lte: 400 } })
```

Expected: Express Basics (400), JavaScript Basics (250).

### Range filtering

```js
db.books.find({
    price: { $gte: 250, $lte: 500 }
})
```

Expected: Express Basics, MongoDB Basics and JavaScript Basics.

### Equality and inequality

```js
db.books.find({ price: { $eq: 400 } })
db.books.find({ price: { $ne: 400 } })
```

### $in and $nin

```js
db.books.find({ price: { $in: [400, 800] } })
db.books.find({ price: { $nin: [400, 800] } })
```

The first matches Express Basics and Advanced Node.js.

**Important:** $ne and $nin can also match documents where the specified field is missing.

---

## 8. Logical Operators

### Implicit AND

All specified conditions must be satisfied.

```js
db.books.find({
    available: true,
    price: { $gt: 300 }
})
```

### Explicit AND — $and

```js
db.books.find({
    $and: [
        { available: true },
        { price: { $gt: 300 } }
    ]
})
```

Both queries return Express Basics, MongoDB Basics and Advanced Node.js.

### OR — $or

At least one condition must be satisfied.

```js
db.books.find({
    $or: [
        { price: { $lt: 300 } },
        { price: { $gt: 600 } }
    ]
})
```

Expected: JavaScript Basics (250), Advanced Node.js (800).

---

## 9. Searching — $regex

Previously in Express, we searched through an array:

```js
books.filter(book =>
    book.title.toLowerCase().includes("node")
)
```

Now MongoDB performs the search:

```js
db.books.find({
    title: {
        $regex: "node",
        $options: "i"
    }
})
```

- $regex matches a regular expression pattern.
- i enables case-insensitive matching.

Expected: Advanced Node.js.

**Best practice:** When accepting search text from an API client, validate it, limit its length, and escape regex metacharacters when the search is intended to match literal text.

---

## 10. Sorting

```js
db.books.find().sort({ price: 1 })
db.books.find().sort({ price: -1 })
```

| Value | Order | Expected prices |
|---|---|---|
| 1 | Ascending | 250, 400, 500, 800 |
| -1 | Descending | 800, 500, 400, 250 |

### Sorting by multiple fields

```js
db.books.find().sort({ price: 1, _id: 1 })
```

When two books have the same price, the unique _id acts as a tie-breaker. This makes ordering deterministic for pagination.

---

## 11. Pagination — skip() and limit()

Pagination avoids returning an unnecessarily large number of documents.

| Method | Purpose |
|---|---|
| skip(n) | Skip the first n documents |
| limit(n) | Return at most n documents |

### Formula

```js
const page = 2;
const limit = 2;
const offset = (page - 1) * limit;
```

### Complete query

```js
db.books.find()
    .sort({ price: 1, _id: 1 })
    .skip(offset)
    .limit(limit)
```

```text
Sorted prices:  250   400 | 500   800
Page:               1   |      2
                         ↑
                     skip(2)
```

Expected: MongoDB Basics (500), Advanced Node.js (800).

### Counting documents

```js
db.books.countDocuments({ price: { $gt: 300 } })
// 3
```

Use the same filter for counting and retrieving documents. Calculate totalPages using Math.ceil(total / limit).

Validate page and limit as positive integers before running a query. MongoDB limit(0) means no limit.

---

## 12. JavaScript Array Operations vs MongoDB Queries

| Previous Express approach | MongoDB approach |
|---|---|
| filter() | find(filter) |
| find() | findOne(filter) |
| includes() | $regex |
| sort((a,b) => a.price - b.price) | sort({ price: 1 }) |
| slice(start, end) | skip(start).limit(limit) |
| filteredArray.length | countDocuments(filter) |

> **Placement Point:** Database-level filtering and pagination avoid transferring all records to Node.js. Indexes can further improve suitable queries. Large offsets may still be expensive; cursor-based pagination is an advanced alternative.

---

## 13. My Actual Mistakes and Corrections

### Mistake 1 — Working in the wrong database

After reopening mongosh, my prompt was test> instead of bookstore>. I inserted five books into test.

Correction:

```js
db
use bookstore
```

For the current query practice, continue using test because the four remaining books are already there.

### Mistake 2 — Deprecated update()

Wrong (worked, but generated a deprecation warning):

```js
db.books.update(
    { title: "Advanced Node.js" },
    { $set: { price: 800 } }
)
```

Correct:

```js
db.books.updateOne(
    { title: "Advanced Node.js" },
    { $set: { price: 800 } }
)
```

### Mistake 3 — Query parameters in the earlier Express project

I forgot to convert page and limit into numbers. For example:

```js
const limit = "3";
const start = 3;
console.log(start + limit); // "33", not 6
```

Convert and validate numeric query parameters before passing them into database operations. Do not pass arbitrary client-supplied objects directly into MongoDB filters.

The MongoDB query-operator assignment has not yet been evaluated; no further mistakes have been assumed.

---

## 14. Independent Practice

Using the existing four documents:

1. Find books costing more than ₹400.
2. Find books costing between ₹250 and ₹500, inclusive.
3. Find books costing either ₹400 or ₹800.
4. Find available books costing more than ₹300.
5. Find books costing less than ₹300 OR more than ₹600.
6. Search for titles containing "basics", ignoring case.
7. Sort all books in descending price order.
8. Retrieve page 2 with limit 2, sorted by ascending price.
9. Count books costing more than ₹300.

---

## 15. Important Placement Questions

1. Difference between find() and findOne()?
2. What is a cursor?
3. Difference between updateOne() and updateMany()?
4. Why is $set used?
5. Difference between matchedCount and modifiedCount?
6. Difference between $gt and $gte?
7. How do $and and $or work?
8. How do skip() and limit() implement pagination?
9. Why do we need a unique sorting tie-breaker?
10. Why should filtering be done in the database rather than in Node.js?

Official reference: https://www.mongodb.com/docs/manual/crud/
