const express = require("express");

const requestLogger = require("./middleware/requestLogger");

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get("/api/health", (req, res) => {
    return res.status(200).json({
        success: true,
       message: "DialMind backend is working perfectly"
    });
});

module.exports = app;