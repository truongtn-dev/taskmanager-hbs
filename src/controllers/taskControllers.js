const Task = require("../models/Task");
const User = require("../models/User");
// Render Handlebars
exports.getTasks = async (req, res) => {
  const tasks = await Task.find()
    .populate("assignTo", "name email")
    .lean(); // Convert to plain JS objects for Handlebars

  res.render("home", {
    tasks: tasks,
    title: "task manager", // Template capitalizes this
    isAdmin: true // Default to true as per demo
  });
};

exports.createTaskForm = async (req, res) => {
  const users = await User.find().lean();
  res.render("create", { users, title: "Create Task" });
};
// API for HTML
exports.createTask = async (req, res) => {
  await Task.create({
    title: req.body.title,
    assignTo: req.body.assignTo,
  });
  res.redirect("/api/tasks/list");
};
exports.updateTaskStatus = async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, {
    status: "complete",
    completedAt: new Date(),
  });
  res.redirect("/api/tasks/list");
};
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/api/tasks/list");
};

// API for Postman (JSON)
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignTo", "name email");
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTasks = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateTasks = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteTasks = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
