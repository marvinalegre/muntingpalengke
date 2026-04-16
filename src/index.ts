import { Hono } from "hono";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/api/clicked", (c) =>
  c.html(`<p>Server says: <strong>${Date.now()}</strong></p>`),
);

export default app;
