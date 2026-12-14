# Searching, Filtering, Sorting and Pagination — Placement Revision Notes

## 1. Why These Features Matter

Clients rarely need every record in a collection.

| Feature | Purpose | Query parameter |
|---|---|---|
| Searching | Find matching text | search=node |
| Filtering | Apply conditions | maxPrice=500 |
| Sorting | Arrange results | sort=asc |
| Pagination | Return a smaller page | page=2&limit=3 |

```http
GET /api/books?search=node&maxPrice=500&sort=asc&page=1&limit=5
```

---

## 2. Searching

Use filter() with includes() for case-insensitive substring search.

```js
let books = await getBooks();
const { search } = req.query;

if (typeof search === "string") {
    books = books.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase())
    );
}
```

Example: search=node matches "Node.js Basics" and "Advanced Node.js".

---

## 3. Filtering

```js
const { maxPrice } = req.query;
// Assume maxPrice has already been validated.
if (maxPrice !== undefined) {
    books = books.filter(book => book.price <= Number(maxPrice));
}
```

Query parameters generally arrive as strings, not numbers. Validate the type, reject blank numeric input, convert and check Number.isFinite().

---

## 4. Sorting

```js
books.sort((a, b) => a.price - b.price); // ascending
books.sort((a, b) => b.price - a.price); // descending
```

| Original prices | Ascending | Descending |
|---|---|---|
| 400, 800, 250 | 250, 400, 800 | 800, 400, 250 |

> **Interview:** sort() mutates its array. filter() and slice() return new arrays. Use [...books].sort(...) if the original order must be preserved.

---

## 5. Pagination

**Why?** Returning thousands of records at once is wasteful. Pagination limits response size.

```js
const page = 2;
const limit = 3;
const start = (page - 1) * limit;
const end = start + limit;
const data = books.slice(start, end);
```

### Example

```text
Index:  0  1  2 | 3  4  5 | 6  7  8 | 9
ID:     1  2  3 | 4  5  6 | 7  8  9 | 10
Page:      1    |    2    |    3    | 4
```

slice(3, 6) returns indices 3, 4 and 5. The end index is excluded.

### Metadata

```js
const total = books.length; // before slicing
const totalPages = Math.ceil(total / limit);
res.json({ total, page, limit, totalPages, data });
```

---

## 6. Full Controller — Reference Solution

This is the array-based learning implementation. It uses page=1, limit=5 and maximum limit=100.

```js
const { getBooks } = require("../utils/bookStorage.js");

const getAllBooks = async (req, res, next) => {
    try {
        const badRequest = (msg) => {
            const err = new Error(msg);
            err.status = 400;
            return err;
        };

        let {
            search, maxPrice, sort,
            page = "1", limit = "5"
        } = req.query;

        if (typeof page !== "string" ||
            typeof limit !== "string" ||
            !page.trim() || !limit.trim()) {
            return next(badRequest("Invalid pagination"));
        }

        page = Number(page);
        limit = Number(limit);

        if (!Number.isSafeInteger(page) || page < 1 ||
            !Number.isInteger(limit) || limit < 1 || limit > 100 ||
            !Number.isSafeInteger(page * limit)) {
            return next(badRequest("Invalid pagination"));
        }

        if (search !== undefined && typeof search !== "string") {
            return next(badRequest("Invalid search"));
        }
        if (maxPrice !== undefined) {
            if (typeof maxPrice !== "string" || !maxPrice.trim()) {
                return next(badRequest("Invalid maxPrice"));
            }
            maxPrice = Number(maxPrice);
            if (!Number.isFinite(maxPrice) || maxPrice < 0) {
                return next(badRequest("Invalid maxPrice"));
            }
        }
        if (sort !== undefined && sort !== "asc" && sort !== "desc") {
            return next(badRequest("Invalid sort"));
        }

        let books = await getBooks();
        if (search !== undefined) {
            books = books.filter(b =>
                b.title.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (maxPrice !== undefined) {
            books = books.filter(b => b.price <= maxPrice);
        }
        if (sort === "asc") books.sort((a, b) => a.price - b.price);
        if (sort === "desc") books.sort((a, b) => b.price - a.price);

        const total = books.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const data = books.slice(start, start + limit);

        res.json({ total, page, limit, totalPages, data });
    } catch (err) {
        return next(err);
    }
};
```

This reference expects centralized error middleware and valid book documents. An out-of-range page returns an empty data array under our chosen API convention.

---

## 7. Execution Order

```text
Validate query → Fetch data → Search/filter → Sort
              → Calculate total → Paginate → Respond
```

Filtering after pagination can exclude matching records on other pages.

### Postman checks

| Query | Expected |
|---|---|
| ?page=2&limit=3 | At most 3 records |
| ?page=0 | 400 |
| ?page=1.5 | 400 |
| ?limit=101 | 400 |
| ?maxPrice=abc | 400 |
| ?search=node&sort=asc | Matching books ordered by price |

---

## 8. My Actual Mistakes and Corrections

### Mistake 1 — Undeclared page and limit

Extract from req.query and supply defaults before using them.

### Mistake 2 — String concatenation

```js
const page = "2";
const limit = "3";
const start = (page - 1) * limit; // 3
console.log(start + limit); // "33", not 6
```

Convert both to numbers before arithmetic.

### Mistake 3 — Wrong response variable

```js
const result = books.slice(start, end);
res.json(books); // wrong: sends full matching array
```

Return the paginated result as data, together with metadata.

### Mistake 4 — Missing validation and metadata

First attempt omitted total and totalPages; correction added them but still missed numeric conversion and validation.

---

## 9. Placement Questions

1. Difference between searching and filtering?
2. Why does sort() need a numeric comparator for prices?
3. Why must query parameters be converted before arithmetic?
4. Why should pagination be performed last?
5. How do you calculate totalPages?

**Next:** MongoDB can execute these operations directly in the database instead of loading every document into Node.js.
