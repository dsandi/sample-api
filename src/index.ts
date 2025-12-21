import express, {
  type Application,
  type Response,
  type Request,
  type NextFunction,
} from "express";
import rootRouter from "#routes/index.js";
import { HttpError } from "#errors/HttpError.js";

const app: Application = express();

app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
      meta: err.meta,
    });
  }

  console.error("Unexpected Error:", err);

  res.status(500).json({
    error: "InternalServerError",
    message: "An unexpected error occurred",
  });
});

app.use(express.json());
const port = 3000;

app.use("/api", rootRouter);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
