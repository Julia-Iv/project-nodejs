const http = require("http");
const getUsers = require("./modules/users");

const hostname = "127.0.0.1";
const port = 3003;

const server = http.createServer((request, response) => {
  // Игнорируем автоматический запрос браузера за иконкой
  if (request.url === "/favicon.ico") {
    response.statusCode = 204;
    response.end();
    return;
  }
  const url = new URL(request.url, `http://${hostname}:${port}`);
  const params = url.searchParams;
  const paramKeys = Array.from(params.keys());

  // Никакие параметры не переданы -> "Hello, World!" (200)
  if (paramKeys.length === 0) {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/plain; charset=utf-8");
    response.end("Hello, World!");
    return;
  }
  // Передан только параметр ?hello
  if (params.has("hello") && paramKeys.length === 1) {
    const name = params.get("hello");

    // Если параметр hello указан, но значение не передано (?hello или ?hello=) -> 400
    if (!name || name.trim() === "") {
      response.statusCode = 400;
      response.setHeader("Content-Type", "text/plain; charset=utf-8");
      response.end("Enter a name");
      return;
    }
    // Если имя передано -> "Hello, <name>." (200)
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/plain; charset=utf-8");
    response.end(`Hello, ${name}.`);
    return;
  }
  // 3. Передан только параметр ?users -> JSON из файла data/users.json (200)
  if (params.has("users") && paramKeys.length === 1) {
    try {
      const usersData = getUsers();
      response.statusCode = 200;
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.end(usersData);
    } catch (error) {
      response.statusCode = 500;
      response.end();
    }
    return;
  }
  // Переданы любые другие параметры -> пустой ответ (500)
  response.statusCode = 500;
  response.end();
});

server.listen(port, hostname, () => {
  console.log(`Сервер запущен по адресу http://${hostname}:${port}`);
});
