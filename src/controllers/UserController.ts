import { type Request, type Response, type NextFunction } from "express";
import { UserService } from "../services/UserService.js";

export const UserController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = req.query.page ? parseInt(req.query.page as string) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;

      const result = await UserService.getAllUsers({ page, limit });
      res.json(result);
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.createUserWithDefaults(req.body);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  },
};
