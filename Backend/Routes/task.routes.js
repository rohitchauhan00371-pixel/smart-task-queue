const express = require("express");

const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  getQueue,
  getNext,
} = require("../controllers/task.controller");

const router = express.Router();

router.get("/next", getNext);

router.get("/queue", getQueue);

router.post("/", createTask);

router.get("/", getTasks);

router.get("/:id", getTask);

router.patch("/:id", updateTask);

router.delete("/:id", deleteTask);

module.exports = router;