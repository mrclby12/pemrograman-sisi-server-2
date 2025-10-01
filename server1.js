const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Halo dari Node.js" }));
});

server.listen(3000, () =>
  console.log("Server Node.js di http://localhost:3000")
);
