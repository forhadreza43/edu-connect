import express from 'express';
import { getUser } from '../controllers/user.controller';
const router = express.Router();

router.get('/', (req, res) => {
   res.send('API is working');
});
router.use('/user', getUser);

export default router;
