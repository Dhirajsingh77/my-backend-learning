# MongoDB CRUD and Query Operators

## 1. CRUD operations
**What:** Create, read, update and delete documents.
**Why:** Persist and retrieve individual records without rewriting JSON files.
**Syntax:** 
   -insertOne(), insertMany(), find(), findOne(), updateOne(), updateMany(), deleteOne(), deleteMany().
**Example:** `db.books.updateOne({title:"Advanced Node.js"}, {$set:{price:800}})`
**My mistakes:** Used deprecated update() instead of updateOne(). Reopened mongosh and inserted records into test instead of bookstore. Check current database with db and switch using use bookstore when appropriate. find() returns a cursor; findOne() returns a matching document or null.

## 2. Comparison operators
**What:** Match field values based on comparisons.
**Why:** Implement filtering at the database level.
**Syntax:** `db.books.find({price: {$gte: 300, $lte: 500}})`
**Example:** $gt (greater than), $gte (greater than or equal), $lt (less than), $lte (less than or equal), $eq (equal), $ne (not equal), $in (matches any specified value).
**My mistakes:** None recorded yet.

## 3. Logical operators
**What:** Combine query conditions.
**Why:** Implement multiple filters.
**Syntax:** `db.books.find({$or: [{price: {$lt: 300}}, {price: {$gt: 600}}]})`
**Example:** `db.books.find({available:true, price:{$lte:500}})` uses implicit AND. Explicit AND: {$and: [condition1, condition2]}.
**My mistakes:** None recorded yet.

## 4. Search
**What:** Match title text using a regular expression.
**Why:** Search documents by a text pattern.
**Syntax:** `db.books.find({title: {$regex:"node", $options:"i"}})`
**Example:** "i" enables case-insensitive matching.
**My mistakes:** None recorded yet.
In applications, escape untrusted input if it is intended to be literal text, and constrain query length.

## 5. Sorting, pagination and counting
**What:** Order query results, skip records and return a bounded set.
**Why:** Avoid loading the full collection into Node.js.
**Syntax:** `db.books.find(filter).sort({price:1,_id:1}).skip((page-1)*limit).limit(limit)`
**Example:** `db.books.find().sort({price:-1,_id:1}).skip(2).limit(2)`.
1 is ascending; -1 descending. _id is a unique tie-breaker for stable sorting. Use countDocuments(filter) for the matching total before pagination.
**My mistakes:** Previously failed to convert query-string page and limit to numbers in Express, causing string concatenation in start + limit. Missing query validation. Validate positive integers and bound limit before passing them to database queries.
