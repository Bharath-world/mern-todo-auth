const express = require("express");
const Todo = require("../models/Todo");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ user: req.userId });
  res.json(todos);
});

router.post("/", auth, async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    user: req.userId
  });
  res.json(todo);
});

router.delete("/:id", auth, async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
