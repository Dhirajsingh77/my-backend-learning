# MongoDB Indexes, Data Modeling and Aggregation — Placement Revision Notes

## 1. Why Indexes?

An index is an auxiliary data structure that helps MongoDB locate matching documents without scanning every record. Think of a book's index: jump to relevant pages rather than read the whole book.

| Without a suitable index | With a suitable index |
|---|---|
| May scan entire collection | Can scan relevant index entries |
| Slow for large selective queries | Often faster selective queries |
| No extra index storage | Extra disk/memory and write cost |

### Syntax

```js
db.books.createIndex({ price: 1 })
db.books.getIndexes()
db.books.find({ price: { $gt: 400 } }).explain("executionStats")
```

Look at winningPlan, totalDocsExamined, totalKeysExamined and nReturned. COLLSCAN means collection scan; IXSCAN indicates index scan. A tiny collection may legitimately use a collection scan.

### Compound and unique indexes

```js
db.expenses.createIndex({ owner: 1, date: -1, _id: -1 })
db.users.createIndex({ email: 1 }, { unique: true })
```

The first supports owner-specific date ordering. Field order matters: design for actual queries, usually equality before sort/range where appropriate. A unique index prevents duplicate values across documents, unlike a simple existence check in code. Existing duplicates can make index creation fail.

> **Placement:** Indexes improve suitable reads but add write overhead. Do not index every field.

---

## 2. Data Modeling — Embed or Reference?

### Embedded document

```js
{ title: "Node.js", author: { name: "John", country: "India" } }
```

Useful when small related data is normally read together and belongs to the parent.

### Reference

```js
{ title: "Node.js", authorId: ObjectId("507f1f77bcf86cd799439011") }
```

Useful for shared entities or independently growing data. In the Expense Tracker, store each expense separately with an owner reference. Avoid unbounded arrays of expenses inside a user.

| Embed | Reference |
|---|---|
| Fewer separate reads | Less duplication for shared data |
| Single-document atomic updates | Independent document lifecycle |
| Bounded child data | Large or independently growing relationships |

MongoDB supports collection-level schema validation; flexible schema does not mean validation is unnecessary.

---

## 3. Aggregation Pipeline

Aggregation processes documents through stages.

```text
Documents → $match → $group → $sort → Results
```

Using the existing test.books dataset (prices 400, 500, 250, 800, all available):

```js
db.books.aggregate([
    { $match: { available: true } },
    { $group: {
        _id: null,
        total: { $sum: "$price" },
        count: { $sum: 1 },
        average: { $avg: "$price" }
    }}
])
```

Expected: total 1950, count 4, average 487.5.

| Stage | Purpose |
|---|---|
| $match | Filter documents |
| $group | Group records and compute totals |
| $project | Select/transform fields |
| $sort | Order results |
| $limit | Restrict result count |
| $lookup | Combine related collections |

### Expense summary (future project)

```js
db.expenses.aggregate([
    { $match: { owner: ObjectId("507f1f77bcf86cd799439011") } },
    { $group: { _id: "$category", totalPaise: { $sum: "$amountPaise" } } },
    { $sort: { totalPaise: -1 } }
])
```

Use the real authenticated owner ID, not the example ID.

## 4. Atomicity and Transactions

Single-document writes are atomic. Transactions can coordinate multiple documents when required (MongoDB replica set or sharded cluster; not a standalone local server). Prefer a suitable model over unnecessary transactions.

---

## 5. Independent Practice

1. Check existing indexes on test.books.
2. Create a price index and inspect explain() before/after; explain why it may not help on four records.
3. Aggregate the total and average price of books priced above 300.
4. Design collections for users and expenses and explain why expenses should reference users.

## 6. Placement Questions

- What is an index? What is its cost?
- Why does compound index order matter?
- Embedding vs referencing?
- What is an aggregation pipeline?
- What is single-document atomicity?

**My mistakes:** Future lesson; none assessed yet. Record only mistakes from actual submissions.

References: https://www.mongodb.com/docs/manual/indexes/ ; https://www.mongodb.com/docs/manual/data-modeling/ ; https://www.mongodb.com/docs/manual/aggregation/
