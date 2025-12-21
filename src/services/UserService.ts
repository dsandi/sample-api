import { runInTransaction } from "#db/transaction.js";
import { UserRepository } from "#repositories/UserRepository.js";
import { type PaginationParams } from "#db/pagination.js";
import { InventoryRepository } from "#repositories/InventoryRepository.js";
import { type CreateUserInput } from "#schemas/user.schema.js";
import { InternalServerError } from "#errors/AppErrors.js";
import { type User } from "#models/User.js";
import type { PaginatedResult } from "#db/pagination.js";

export const UserService = {
  async getAllUsers(params: PaginationParams): Promise<PaginatedResult<User>> {
    try {
      return await UserRepository.findAllPaginated(params);
    } catch (error) {
      throw new InternalServerError("Failed to fetch users", { cause: error });
    }
  },

  async createUserWithDefaults(userData: CreateUserInput) {
    return await runInTransaction(async (client) => {
      const user = await UserRepository.create(userData, client);
      await InventoryRepository.createDefaultData(user.id, client);
      return user;
    });
  },
};
