import { Router } from "express";
import { UserController } from "../controllers/UserController.js";
import { validateBody } from "#middleware/validateBody.js";
import { CreateUserSchema } from "../schemas/user.schema.js";

const router = Router();

router.get("/", UserController.list);
router.post("/", validateBody(CreateUserSchema), UserController.create);

export default router;
