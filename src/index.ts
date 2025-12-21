import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import validateBody from "#middlewares/validateBody.js";

const app: Application = express();
const port = 3000;

app.get("/", validateBody, (req: Request, res: Response) => {
  res.send("xd");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
