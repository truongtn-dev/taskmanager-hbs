const express = require("express");
const ctrl = require("../controllers/taskControllers");
const router = express.Router();
// routing path postman
router.get("/", ctrl.getAllTasks);
router.post("/", ctrl.createTasks);
router.put("/:id", ctrl.updateTasks);
router.delete("/:id", ctrl.deleteTasks);
// routing path form
router.post("/create", ctrl.createTask);
router.post("/complete/:id", ctrl.updateTaskStatus);
router.post("/delete/:id", ctrl.deleteTask);
// routing path ejs
router.get("/list", ctrl.getTasks);
router.get("/create", ctrl.createTaskForm);
module.exports = router;
