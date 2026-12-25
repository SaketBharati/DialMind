const express = require("express");
const cors = require("cors");
const corsOptions = require("./config/cors");

const requestLogger = require("./middleware/requestLogger");

const app = express();

app.use(requestLogger);
app.use(
    cors(
        corsOptions
    )
);
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(200).json({
        success: true,
       message: "DialMind backend is working perfectly"
    });
});

module.exports = app;