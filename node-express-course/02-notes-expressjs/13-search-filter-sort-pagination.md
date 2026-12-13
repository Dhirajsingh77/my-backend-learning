# Searching, Filtering, Sorting and Pagination

## 1. Searching
**What:** Match a text fragment against resource fields.
**Why:** Help clients find relevant resources.
**Syntax:** `items.filter(x => x.title.toLowerCase().includes(search.toLowerCase()))`
**Example:** GET /api/books?search=node
**My mistakes:** None recorded for this lesson yet.

## 2. Filtering
**What:** Select records satisfying a condition.
**Why:** Narrow down results.
**Syntax:** `items.filter(x => x.price <= maxPrice)`
**Example:** GET /api/books?maxPrice=500
Validate query values before converting/using them. Reject non-string, empty or non-finite numeric inputs when a number is required.
**My mistakes:** None recorded for this lesson yet.

## 3. Sorting
**What:** Arrange records in a specified order.
**Why:** Support predictable ordering.
**Syntax:** `items.sort((a, b) => a.price - b.price)`
**Example:** `items.sort((a, b) => b.price - a.price)` sorts highest price first.
sort() mutates the array. Copy first if the original order must remain unchanged.
**My mistakes:** None recorded yet.

## 4. Pagination
**What:** Return a subset of the matching records.
**Why:** Avoid unnecessarily large responses.
**Syntax:** `const start = (page - 1) * limit; const data = items.slice(start, start + limit);`
**Example:** page=2, limit=3 starts at index 3 and returns up to 3 records.
Use positive integer page and limit values. Set defaults and a maximum limit.
Calculate total before slicing; totalPages = Math.ceil(total / limit).
**My mistakes:** None recorded yet.

## 5. Combining operations
**What:** Search/filter, then sort, then paginate.
**Why:** Pagination must operate on the full matching, ordered result set.
**Syntax:** GET /api/books?search=node&maxPrice=500&sort=asc&page=1&limit=5
**Example:** `res.json({ total, page, limit, totalPages, data });`
Return an empty data array for a page beyond the available results under this API's chosen convention.
**My mistakes:** None recorded yet.
