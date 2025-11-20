const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.post('/', taskController.createTask);         // POST /api/tasks
router.get('/', taskController.getTasks);           // GET /api/tasks?status=todo
router.get('/:id', taskController.getTaskById);     // GET /api/tasks/:id
router.patch('/:id', taskController.updateTask);    // PATCH /api/tasks/:id
router.delete('/:id', taskController.deleteTask);   // DELETE /api/tasks/:id

module.exports = router;
