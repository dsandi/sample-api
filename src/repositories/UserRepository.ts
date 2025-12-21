import { type PoolClient } from "pg";
import pool from "../db/connection.js";
import { paginate, type PaginationParams } from "../db/pagination.js";
import { type User } from "../models/User.js";
import { InternalServerError } from "#errors/AppErrors.js";

export const UserRepository = {
  async findByEmail(email: string): Promise<User | null> {
    const { rows } = await pool.query<User>(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    return rows[0] || null;
  },

  async findAll(): Promise<User[]> {
    const { rows } = await pool.query<User>(
      "SELECT * FROM users ORDER BY created_at DESC",
    );
    return rows;
  },

  async findAllPaginated(params: PaginationParams) {
    return await paginate<User>("users", params);
  },

  async create(
    data: { email: string; status: string },
    client: PoolClient,
  ): Promise<User> {
    const { rows } = await client.query<User>(
      "INSERT INTO users (email, status) VALUES ($1, $2) RETURNING *",
      [data.email, data.status],
    );
    const newUser = rows[0];
    if (!newUser) {
      throw new InternalServerError(
        "Failed to create user record: No rows returned",
      );
    }

    return newUser;
  },
};
