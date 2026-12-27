/**
 * Creates an Express middleware that validates `req.body`, `req.params`, and `req.query`
 * against a Zod schema.
 * @param {import("zod").ZodTypeAny} schema - A Zod object schema with optional `body`, `params`, and `query` keys.
 */
export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));

      return res.status(400).json({
        message: "Validation failed",
        errors,
      });
    }

    if (result.data.body !== undefined) {
      req.body = result.data.body;
    }
    req.validated = result.data;
    next();
  };
}
