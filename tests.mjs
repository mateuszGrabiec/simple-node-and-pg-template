import test from "node:test";
import assert from "node:assert";
import { server } from "./server.mjs";

test("GET / returns Hello World", async (t) => {
  // Start server on random port
  await new Promise((resolve) => server.listen(0, resolve));

  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;

  const res = await fetch(baseUrl + "/");
  const body = await res.text();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body, "Hello World!\n");

  server.close();
});

test("GET /unknown returns 404", async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));

  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;

  const res = await fetch(baseUrl + "/does-not-exist");
  const body = await res.text();

  assert.strictEqual(res.status, 404);
  assert.strictEqual(body, "Not found");

  server.close();
});
