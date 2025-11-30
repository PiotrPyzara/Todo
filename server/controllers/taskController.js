// server/controllers/taskController.js
import Task from "../models/Task.js";

export const getTaks = async (req,res) => {
  try {
    const tasks = await Task.find({userId: req.user.userId});
    res.json(tasks);
  } catch (err) {
    res.status(500).json({message: "Błąd serwera"});
  }
}

export const addTask = async (req,res) => {
  const { title, description} = req.body;

  try {
    const task = new Task({title,description, userId: req.user.userId});
    await task.save();

    res.status(201).json(task);
  } catch(err) {
    res.status(500).json({message: "Błąd serwera"});
  }
}

export const updateTask = async (req,res) => {
  const { id } = req.params;
  const { title, description} = req.body;

  try {
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.userId },
      { title, description },
      { new: true }
    );

    if(!task) {
      return res.status(404).json({message: "Nie znaleziono zadania"});
    }

    res.json(task);
  } catch(err) {
    res.status(500).json({message: "Błąd serwera"});
  }
}

export const deleteTask = async (req,res) => {
  const {id} = req.params;

  try {
    const task = await Task.findOneAndDelete({
      _id: id,
      userId: req.user.userId
    });

    if(!task) {
      return res.status(404).json({message: "Nie znaleziono zadania"});
    }

    res.json({message: "Zadanie usunięte"});
  } catch(err) {
    res.status(500).json({message: "Błąd serwera"});
  }
}