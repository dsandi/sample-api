import pool from "./connection.js";
import { faker } from "@faker-js/faker";

async function seed() {
  const client = await pool.connect();

  try {
    console.log("⏳ Initializing database seed...");
    await client.query("BEGIN");

    // 1. Wipe all existing data and reset auto-incrementing IDs
    // We use CASCADE to handle foreign key relationships automatically
    console.log("🧹 Cleaning tables...");
    await client.query(`
      TRUNCATE users, categories, items, transactions, voids 
      RESTART IDENTITY CASCADE
    `);

    // 2. Seed Categories (Logical parents for Inventory)
    console.log("📂 Seeding categories...");
    const categoryNames = [
      "Electronics",
      "Apparel",
      "Home & Office",
      "Accessories",
    ];
    const categoryIds: number[] = [];

    for (const name of categoryNames) {
      const res = await client.query(
        "INSERT INTO categories (name) VALUES ($1) RETURNING id",
        [name],
      );
      categoryIds.push(res.rows[0].id);
    }

    // 3. Seed Users
    console.log("👥 Seeding users...");
    const userIds: number[] = [];
    for (let i = 0; i < 50; i++) {
      const res = await client.query(
        "INSERT INTO users (email, status) VALUES ($1, $2) RETURNING id",
        [
          faker.internet.email().toLowerCase(),
          faker.helpers.arrayElement(["active", "active", "pending"]), // Weight toward active
        ],
      );
      userIds.push(res.rows[0].id);
    }

    // 4. Seed Inventory Items
    console.log("📦 Seeding inventory items...");
    for (let i = 0; i < 100; i++) {
      await client.query(
        "INSERT INTO items (category_id, name, price, image_id) VALUES ($1, $2, $3, $4)",
        [
          faker.helpers.arrayElement(categoryIds),
          faker.commerce.productName(),
          faker.commerce.price({ min: 10, max: 1500 }),
          faker.string.alphanumeric(12),
        ],
      );
    }

    // 5. Seed Transactions
    console.log("💳 Seeding transactions...");
    const transactionIds: number[] = [];
    for (let i = 0; i < 200; i++) {
      const res = await client.query(
        `INSERT INTO transactions (user_id, amount, status, card_last4) 
         VALUES ($1, $2, $3, $4) RETURNING id`,
        [
          faker.helpers.arrayElement(userIds),
          faker.commerce.price({ min: 5, max: 1000 }),
          faker.helpers.arrayElement([
            "success",
            "success",
            "success",
            "failed",
          ]), // Most succeed
          faker.finance.creditCardNumber("####").slice(-4),
        ],
      );
      transactionIds.push(res.rows[0].id);
    }

    // 6. Seed Voids (linked to ~10% of transactions)
    console.log("🚫 Seeding voids...");
    const transactionsToVoid = faker.helpers.arrayElements(transactionIds, 20);

    for (const txId of transactionsToVoid) {
      await client.query(
        "INSERT INTO voids (transaction_id, status, reason) VALUES ($1, $2, $3)",
        [
          txId,
          "completed",
          faker.helpers.arrayElement([
            "Customer request",
            "Fraud suspicion",
            "System error",
          ]),
        ],
      );

      // Update the transaction status to reflect the void
      await client.query("UPDATE transactions SET status = $1 WHERE id = $2", [
        "failed",
        txId,
      ]);
    }

    await client.query("COMMIT");
    console.log("✅ Database seeded successfully!");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("❌ Error seeding database:", error);
  } finally {
    client.release();
    // Close the pool so the script exits immediately
    await pool.end();
  }
}

seed();
