import express from 'express';
import { errorHandler } from './middlewares/error-handler.middleware.js';
import userRouter from './routers/user.router.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/users', userRouter);

// last middleware in stack 
app.use(errorHandler);

export default app;