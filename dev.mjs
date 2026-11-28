import { createServer } from "node:http";
import worker from "./dist/server/index.js";

const port = Number(process.env.PORT || 4321);
const origin = "http://127.0.0.1:" + port;
createServer(async (request, response) => {
  try {
    const result = await worker.fetch(
      new Request(new URL(request.url, origin), { method: request.method }),
      process.env,
    );
    response.writeHead(result.status, Object.fromEntries(result.headers));
    response.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    response.writeHead(500).end("Tulip could not serve this request.");
  }
}).listen(port, "127.0.0.1", () => console.log("Tulip is running at " + origin));
