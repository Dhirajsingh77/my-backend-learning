# Mongoose Queries, Relationships and Middleware — Placement Revision Notes

## 1. Database-Level Search and Pagination

Mongoose query builders support MongoDB filters, projection, sorting, skip and limit. Build an allowlisted filter rather than passing req.query directly.

```js
// Inside an async Express controller with try/catch.
const rawPage = req.query.page ?? "1";
const rawLimit = req.query.limit ?? "5";
if (typeof rawPage !== "string" || typeof rawLimit !== "string" ||
    !/^\d+$/.test(rawPage) || !/^\d+$/.test(rawLimit)) {
    return res.status(400).json({ msg: "Invalid pagination" });
}
const page = Number(rawPage);
const limit = Number(rawLimit);
if (!Number.isSafeInteger(page) || page < 1 || limit < 1 ||
    limit > 100 || !Number.isSafeInteger(page * limit)) {
    return res.status(400).json({ msg: "Invalid pagination" });
}

const filter = {};
const search = req.query.search;
if (search !== undefined) {
    if (typeof search !== "string" || search.length > 100) {
        return res.status(400).json({ msg: "Invalid search" });
    }
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.title = { $regex: escaped, $options: "i" };
}
const rawMax = req.query.maxPrice;
if (rawMax !== undefined) {
    if (typeof rawMax !== "string" || !rawMax.trim() ||
        !Number.isFinite(Number(rawMax)) || Number(rawMax) < 0) {
        return res.status(400).json({ msg: "Invalid maxPrice" });
    }
    filter.price = { $lte: Number(rawMax) };
}
const sort = req.query.sort ?? "asc";
if (sort !== "asc" && sort !== "desc") {
    return res.status(400).json({ msg: "Invalid sort" });
}
const [total, data] = await Promise.all([
    Book.countDocuments(filter),
    Book.find(filter).sort({ price: sort === "asc" ? 1 : -1, _id: 1 })
        .skip((page - 1) * limit).limit(limit).lean()
]);
res.json({ total, page, limit, totalPages: Math.ceil(total / limit), data });
```

lean() returns plain objects, useful for read-only responses. Count and list are separate queries, so concurrent changes may make metadata temporarily differ. Use suitable indexes; arbitrary substring regex may still be expensive.

## 2. Projection

```js
await Book.find().select("title price");
await Book.find().select("-__v");
```

Projection selects fields. Never rely on frontend hiding to protect private fields.

## 3. Relationships and populate()

```js
const expenseSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    amountPaise: { type: Number, required: true, min: 1 },
    category: { type: String, required: true }
});
```

```js
const expenses = await Expense.find({ owner: req.user.id })
    .populate("owner", "name");
```

populate resolves references into related documents. It is not an authorization check. Reference existence is not automatically enforced like a relational foreign key.

## 4. Middleware / Hooks

```js
bookSchema.pre("save", function () {
    console.log("About to save a book");
});
```

Define before compiling the model. Use normal function syntax when document this is required. save hooks do not automatically run for findOneAndUpdate. Do not put essential password hashing in a hook and then bypass it through query updates; the auth lesson uses explicit hashing.

## 5. Aggregation in Mongoose

```js
const owner = new mongoose.Types.ObjectId(req.user.id);
const summary = await Expense.aggregate([
    { $match: { owner } },
    { $group: { _id: "$category", totalPaise: { $sum: "$amountPaise" } } }
]);
```

Aggregation does not automatically cast pipeline values like normal Mongoose queries.

## 6. Independent Practice

Upgrade the Book API list endpoint to support search, maxPrice, sort, page and limit. Test invalid types, repeated parameters, literal regex characters and missing results. Create a User/Expense reference model in a separate project and query only one owner.

Placement: lean vs hydrated document? populate vs embedding? document vs query middleware? Why validate filters? Why use indexes?

**My mistakes to revisit:** Query strings caused string concatenation, and pagination returned the wrong array in the earlier Express assignment. New lesson not evaluated.

References: https://mongoosejs.com/docs/queries.html ; https://mongoosejs.com/docs/populate.html ; https://mongoosejs.com/docs/middleware.html
