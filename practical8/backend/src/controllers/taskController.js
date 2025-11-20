const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  try {
    const clean = (v) => (v === "" ? null : v);

    const { title, description, dueDate, startDate, endDate, priority, assignedTo } = req.body;

    const task = new Task({
      title,
      description,
      priority,
      dueDate: clean(dueDate),
      startDate: clean(startDate),
      endDate: clean(endDate),
      assignedTo: clean(assignedTo),
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const tasks = await Task.find(filter).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const clean = (v) => (v === "" ? null : v);

    const updatedData = {
      ...req.body,
      dueDate: clean(req.body.dueDate),
      startDate: clean(req.body.startDate),
      endDate: clean(req.body.endDate),
    };

    const updated = await Task.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
