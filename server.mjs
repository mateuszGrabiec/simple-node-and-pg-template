import { createServer } from "node:http";
import { init, pool } from "./db.mjs";
import { DummyService } from "./controllers/dummy.mjs";

let dummyService = null;

async function initApp() {
  try {
    init();
    dummyService = new DummyService(pool);
  } catch (err) {
    console.error("Failed to init", err);
  }
}

await initApp();

const server = createServer(async (req, res) => {
  console.log("url", req.url);
  switch (req.url) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Hello World!\n");
      break;
    case "/api/dummy_data":
      await dummyService.handleRequest(req, res);
      break;
    default:
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
  }
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Listening on http://127.0.0.1:3000");
});

export { server };
