const env = require("./config/env");

const http = require("node:http");
const app = require("./app");

const server = http.createServer(app);

server.listen(env.PORT, () => {
    console.log(`DialMind server running on port ${env.PORT}`);
    console.log(`Environment: ${env.NODE_ENV}`);
});