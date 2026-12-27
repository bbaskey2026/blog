import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validate } from "../middlewares/validate.middleware.js";
import { registerSchema, updateBlogSchema } from "../schemas/index.js";

function runMiddleware(middleware, req) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(payload) {
        this.body = payload;
        resolve({ nextCalled: false, res: this });
        return this;
      },
    };
    middleware(req, res, () => resolve({ nextCalled: true, res }));
  });
}

describe("Zod validation middleware and schemas", () => {
  it("passes valid register payload and trims fields", async () => {
    const req = {
      body: { name: "  Alice  ", email: "alice@example.com", password: "secret123" },
      params: {},
      query: {},
    };
    const { nextCalled } = await runMiddleware(validate(registerSchema), req);
    assert.equal(nextCalled, true);
    assert.equal(req.body.name, "Alice");
  });

  it("rejects invalid register payload with 400", async () => {
    const req = {
      body: { name: "", email: "not-an-email", password: "123" },
      params: {},
      query: {},
    };
    const { nextCalled, res } = await runMiddleware(validate(registerSchema), req);
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.message, "Validation failed");
    assert.ok(res.body.errors.length >= 3);
  });

  it("rejects invalid Mongo ObjectId in params", async () => {
    const req = {
      body: { title: "Updated" },
      params: { id: "invalid-id" },
      query: {},
    };
    const { nextCalled, res } = await runMiddleware(validate(updateBlogSchema), req);
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.errors[0].path, "params.id");
  });
});
