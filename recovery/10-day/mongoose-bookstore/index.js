require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const bookRouter = require("./routes/bookRoutes"); // Added
const authRouter=require("./routes/authRoutes")

const app = express();

app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/books", bookRouter); // Added
app.use("/api/auth",authRouter);

// 404 middleware
app.use((req, res, next) => {
    const err = new Error("Page not found");
    err.status = 404;
    next(err);
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack); // Add this line
    let status = err.status || 500;

    if (err.name === "ValidationError") {
        status = 400;
    }

    if (err.name === "CastError") {
        status = 400;
    }

    res.status(status).json({
        msg: status >= 500
            ? "Internal server error"
            : err.message
    });
});

// Server startup
async function start() {
    await connectDB();

    app.listen(process.env.PORT || 8000, () => {
        console.log("Server started");
    });
}

start().catch(err => {
    console.error("Startup failed:", err.message);
    process.exit(1);
});