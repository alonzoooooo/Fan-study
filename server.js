const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 8080;
const page = fs.readFileSync(path.join(__dirname, "index.html"));

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page);
  })
  .listen(port, () => console.log("Fan Study site listening on port " + port));
