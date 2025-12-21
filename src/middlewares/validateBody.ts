import {
  type RequestHandler,
  type Request,
  type Response,
  type NextFunction,
} from "express";

const middleware: RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log("middleware applied");
  next();
};

export default middleware;
