import { type PoolClient } from "pg";
import pool from "./connection.js";
import { InternalServerError } from "../errors/AppErrors.js";

export async function runInTransaction<T>(
  action: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await action(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error instanceof Error
      ? error
      : new InternalServerError("Transaction failed", { cause: error });
  } finally {
    client.release();
  }
}
