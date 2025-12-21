import { type PoolClient } from "pg";

export const InventoryRepository = {
  async createDefaultData(userId: number, client: PoolClient): Promise<void> {
    const catRes = await client.query(
      "INSERT INTO categories (name) VALUES ($1) RETURNING id",
      ["General"],
    );
    const categoryId = catRes.rows[0].id;

    await client.query(
      "INSERT INTO items (category_id, name, price) VALUES ($1, $2, $3)",
      [categoryId, "Welcome Gift", 0.0],
    );
  },
};
