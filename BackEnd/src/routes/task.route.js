import express from 'express'
import { getTask } from '../controllers/task.controller.js'
import { createTask } from '../controllers/task.controller.js'
import { updateTask } from '../controllers/task.controller.js'
import { deletetask } from '../controllers/task.controller.js'

const router = express.Router()

router.get('/', getTask)
router.post('/', createTask)
router.put('/:id', updateTask)
router.delete('/:id', deletetask)

export default router