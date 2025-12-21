import { type Request, type Response } from "express";

export async function getUsers(req: Request, res: Response): Promise<void> {
  console.log(req, res);
  return;
}
