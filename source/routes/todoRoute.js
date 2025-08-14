import express from 'express'
import {getController, postController ,delController } from '/Users/nguyentung/Desktop/todo-service/source/controllers/todoController.js'

const router = express.Router();

router.post('/',postController)
router.get('/', getController)
router.delete('/:id', delController)


export default router