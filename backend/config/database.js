import { env } from "./env.js";
import { connectDB } from "./db.js";
import { ensureTextIndex } from "../utils/textIndex.js";

let databaseInitialization;

export function initializeDatabase() {
  if (!databaseInitialization) {
    databaseInitialization = connectDB(env.mongoUri)
      .then(ensureTextIndex)
      .catch((error) => {
        databaseInitialization = undefined;
        throw error;
      });
  }

  return databaseInitialization;
}
