import { Router } from 'express';
import { bulkCreate, updateOne } from '../controllers/user.controller.js';

let userRouter = Router();

userRouter.post('/bulk-create', bulkCreate);
userRouter.put('/update-one/:id', updateOne);

export default userRouter;