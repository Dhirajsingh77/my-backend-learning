const express = require("express");
const app = express();

app.use(express.json());

let stationery = [
    { id: 1, name: "Notebook", price: 100, stock: 20 },
    { id: 2, name: "Pen", price: 10, stock: 50 },
    { id: 3, name: "Pencil", price: 5, stock: 100 }
];

// GET - Retrieve all items
app.get("/api/stationery", (req, res) => {
    res.json(stationery);
});

// PUT - Replace all editable fields
app.put("/api/stationery/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, price, stock } = req.body ?? {};

    const result = stationery.find(x => x.id === id);

    if (!result) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    if (
        typeof name !== "string" || !name.trim() ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    result.name = name.trim();
    result.price = price;
    result.stock = stock;

    return res.status(200).json(result);
});

// PATCH - Update selected fields
app.patch("/api/stationery/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, price, stock } = req.body ?? {};

    const result = stationery.find(x => x.id === id);

    if (!result) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    // Validate supplied fields

    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Invalid name"
            });
        }
    }

    if (price !== undefined) {
        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                message: "Invalid price"
            });
        }
    }

    if (stock !== undefined) {
        if (!Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({
                message: "Invalid stock"
            });
        }
    }

    // Modify only after all validations pass

    if (name !== undefined) result.name = name.trim();
    if (price !== undefined) result.price = price;
    if (stock !== undefined) result.stock = stock;

    return res.status(200).json(result);
});

// DELETE - Remove an item
app.delete("/api/stationery/:id", (req, res) => {
    const id = Number(req.params.id);

    const result = stationery.find(x => x.id === id);

    if (!result) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    stationery = stationery.filter(x => x.id !== id);

    return res.status(200).json({
        message: "Item deleted successfully"
    });
});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Page not found"
    });
});

app.listen(8000, () => {
    console.log("Server is listening on port 8000");
});