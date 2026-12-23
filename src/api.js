const http = require("http");
const server = http.createServer((request, response) => {
  if (request.url === "/users") {
    response.status = 200;
    response.statusMessage = "ok";
    response.header = "Content-Type: application/json";
    response.write("{}");
    response.end();
    return;
  }

  response.status = 200;
  response.statusMessage = "ok";
  response.header = "Content-Type: text/plain";
  response.write("hello,world");
  response.end();
});
server.listen(3000, "127.0.0.1", () => {
  console.log("Сервер запущен по адресу http://127.0.0.1:3000");
});
