import type { Request, Response } from 'express';
import { getAll } from '../services/user.services';

export const getUser = async (req: Request, res: Response) => {
   const users = await getAll();
   res.json({ users });
};
