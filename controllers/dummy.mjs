export class DummyService {
  constructor(pool) {
    this.pool = pool;
  }

  async #getAllDummy() {
    const results = await this.pool.query("SELECT * FROM dummy_data");
    return results.rows;
  }

  async handleRequest(req, res) {
    try {
      const rows = await this.#getAllDummy();
      const data = JSON.stringify(rows);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    } catch (err) {
      console.error(err);
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
    }
  }
}
