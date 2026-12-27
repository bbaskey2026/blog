import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { getPagination } from "../utils/pagination.js";
import { generateSlug } from "../utils/slug.js";

describe("Core utilities", () => {
  it("computes pagination with bounds", () => {
    assert.deepEqual(getPagination({ page: "2", limit: "20" }), {
      page: 2,
      limit: 20,
      skip: 20,
    });
    assert.deepEqual(getPagination({ page: "-5", limit: "500" }), {
      page: 1,
      limit: 100,
      skip: 0,
    });
  });

  it("generates URL-safe slugs", () => {
    assert.equal(generateSlug("  Hello, World! 2026 "), "hello-world-2026");
  });

  it("constructs ApiError with statusCode and status", () => {
    const err = new ApiError(404, "Not found");
    assert.equal(err.statusCode, 404);
    assert.equal(err.status, 404);
    assert.equal(err.message, "Not found");
  });

  it("constructs ApiResponse with success flag", () => {
    const res = new ApiResponse(201, { id: 1 }, "Created");
    assert.equal(res.success, true);
    assert.equal(res.statusCode, 201);
    assert.deepEqual(res.data, { id: 1 });
  });
});
