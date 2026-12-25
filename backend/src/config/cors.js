const env = require("./env");

const corsOptions = {
    origin: new URL(env.FRONTEND_URL).origin,

    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"],

    allowedHeaders: ["Content-Type", "Authorization"],

    maxAge: 600,

    optionsSuccessStatus: 204
};

module.exports = corsOptions;