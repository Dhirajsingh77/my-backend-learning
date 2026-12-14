# REST API Conventions — Placement Revision Notes

## 1. What is REST?

REST stands for **Representational State Transfer**. It is an architectural style for networked applications. HTTP REST-style APIs expose resources (books, students, users) through URLs and representations such as JSON.

**Why?** Consistent interfaces make APIs easier to understand, use and maintain.

---

## 2. Resource-Oriented Endpoints

Use nouns for resources and HTTP methods for actions.

| Bad design | Preferred design |
|---|---|
| GET /api/getBooks | GET /api/books |
| POST /api/addBook | POST /api/books |
| GET /api/getBookById/5 | GET /api/books/5 |
| GET /api/deleteStudent/5 | DELETE /api/students/5 |
| PATCH /api/updateBook/5 | PATCH /api/books/5 |

### Express syntax

```js
app.use("/api/books", bookRouter);

// Inside bookRouter:
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", createBook);
router.put("/:id", replaceBook);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);
```

The controller names above are illustrative.

---

## 3. HTTP Methods — CRUD

| Method | Purpose | Endpoint | Typical success |
|---|---|---|---|
| GET | Retrieve collection | /api/books | 200 |
| GET | Retrieve one | /api/books/5 | 200 |
| POST | Create | /api/books | 201 |
| PUT | Replace | /api/books/5 | 200 or 204 |
| PATCH | Partial update | /api/books/5 | 200 or 204 |
| DELETE | Remove | /api/books/5 | 200 or 204 |

PUT can also create a resource at a known URL if the API supports it (201).

### PUT vs PATCH

```http
PUT /api/books/5
```

```json
{ "title": "Express Basics", "price": 450, "available": true }
```

```http
PATCH /api/books/5
```

```json
{ "price": 450 }
```

PUT replaces the resource representation; PATCH requests a partial modification.

---

## 4. HTTP Status Codes

| Code | Meaning | Example |
|---|---|---|
| 200 | OK | Retrieved a book |
| 201 | Created | Added a book |
| 204 | No Content | Successful deletion without body |
| 400 | Bad Request | Invalid price |
| 401 | Unauthorized | Missing/invalid authentication |
| 403 | Forbidden | Access refused |
| 404 | Not Found | Requested book missing |
| 409 | Conflict | Duplicate unique email |
| 500 | Internal Server Error | Unexpected storage failure |

```js
res.status(201).json(book);
res.status(204).end(); // no response body
```

### Interview: 401 vs 403

401 means valid authentication credentials are required. 403 means the server refuses access, for example because an authenticated user lacks the necessary permission.

---

## 5. Safe and Idempotent Methods

**Safe:** The client does not request a state change.

**Idempotent:** Repeating an identical request has the same intended effect on the server as making it once.

| Method | Safe | Idempotent |
|---|---|---|
| GET | Yes | Yes |
| POST | No | Not guaranteed |
| PUT | No | Yes |
| PATCH | No | Not guaranteed |
| DELETE | No | Yes |

### DELETE example

```text
Initial IDs: [1, 2, 3]
DELETE /api/books/2 → 200 → IDs [1, 3]
DELETE /api/books/2 → 404 → IDs [1, 3]
```

> **Placement point:** Idempotency is about the intended effect, not identical HTTP responses.

---

## 6. Consistent Error Responses

Hide internal error details from clients; log them server-side.

```js
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const status = err.status || 500;
    if (status >= 500) console.error(err);

    const msg = status >= 500
        ? "Internal server error"
        : err.message;

    res.status(status).json({ msg });
});
```

This assumes application-generated errors use valid HTTP status codes and client-safe 4xx messages.

### Ternary syntax

```js
condition ? valueIfTrue : valueIfFalse
```

When status is 500, the first branch must be the generic error message.

---

## 7. REST Best Practices

- Use predictable resource URLs and appropriate status codes.
- Validate input and return consistent representations.
- Keep each request self-contained (stateless request handling).
- Separate routing, request processing and data access.
- Use pagination for large collections.
- Never use GET to request deletion or creation.

---

## 8. My Actual Mistakes

| Mistake | Correction |
|---|---|
| Suggested /api/delete/5 | DELETE /api/students/5 |
| Left resource endpoints blank in assessment | Derive URL from noun and ID |
| Said idempotency means same output | Same intended server-side effect |
| Used 404 for invalid request data | 400 for invalid input |
| Confused missing resource and internal errors | 404 vs 500 |
| Returned 200 or full array on creation | 201 and new resource |
| Reversed error ternary branches | For 5xx, generic message first |

---

## 9. Placement Questions

1. What is REST?
2. Difference between PUT and PATCH?
3. Why is DELETE idempotent even if it returns 404 the second time?
4. Difference between 401 and 403?
5. Why should GET not delete resources?
