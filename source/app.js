import express from 'express'
import router from '/Users/nguyentung/Desktop/todo-service/source/routes/todoRoute.js'
import connect from '/Users/nguyentung/Desktop/todo-service/source/config/db.js'
import dotenv from 'dotenv';

dotenv.config();
const app = express();
connect();
app.use(express.json());
app.use('/api/todo',router)

export default app