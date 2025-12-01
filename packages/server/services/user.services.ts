import db from '../utils/db';

export const getAll = async () => {
   const users = await db.test.findMany();
   return users;
};
