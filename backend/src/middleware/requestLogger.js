const { performance } = require("node:perf_hooks");

const requestLogger = (req, res, next) => {
    const start = performance.now();

    res.on("finish", () => {
        const duration = performance.now() - start;

        console.log(
            `${req.method} ${req.path} ${res.statusCode} ${duration.toFixed(2)}ms`
        );
    });

    next();
};

module.exports = requestLogger;