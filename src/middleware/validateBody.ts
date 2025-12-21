import { type Request, type Response, type NextFunction } from "express";
import { ZodError, type ZodObject } from "zod";

export const validateBody =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (e: unknown) {
      if (e instanceof ZodError) {
        return res.status(400).json({
          error: "ValidationError",
          details: e.issues,
        });
      }
      next(e);
    }
  };
