require("dotenv").config();

const http = require("node:http");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log(`DialMind server running on port ${PORT}`);
});