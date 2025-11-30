// server/controllers/taskController.js
import Task from "../models/Task.js"; // Importujemy model Task

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }); // Pobieramy zadania dla zalogowanego użytkownika
    res.json(tasks); // Zwracamy zadania jako JSON
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // Obsługa błędu serwera
  }
};

export const addTask = async (req, res) => {
  const { title, description } = req.body; // Pobieramy dane z ciała żądania
  try {
    const task = new Task({ title, description, userId: req.user.userId }); // Tworzymy nowe zadanie
    await task.save(); // Zapisujemy je w bazie danych
    res.status(201).json(task); // Zwracamy zadanie z kodem 201
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // Obsługa błędu
  }
};

export const updateTask = async (req, res) => {
  const { id } = req.params; // Pobieramy ID zadania z parametrów
  const { title, description } = req.body; // Pobieramy dane aktualizacji
  try {
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.userId }, // Znajdujemy zadanie po ID i użytkowniku
      { title, description }, // Ustawiamy nowe dane
      { new: true } // Zwróć zaktualizowany dokument
    );
    if (!task)
      return res.status(404).json({ message: "Nie znaleziono zadania" }); // Jeśli nie znaleziono
    res.json(task); // Zwracamy zaktualizowane zadanie
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // Obsługa błędu
  }
};

export const deleteTask = async (req, res) => {
  const { id } = req.params; // Pobieramy ID zadania z parametrów
  try {
    const task = await Task.findOneAndDelete({
      _id: id,
      userId: req.user.userId,
    }); // Usuwamy zadanie
    if (!task)
      return res.status(404).json({ message: "Nie znaleziono zadania" }); // Jeśli nie znaleziono
    res.json({ message: "Zadanie usunięte" }); // Potwierdzenie usunięcia
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // Obsługa błędu
  }
};
