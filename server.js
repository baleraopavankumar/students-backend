const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let students = [
  { id: 1, name: "Bhalerao Pavan", email: "bhaleraopavan11@gmail.com", age: 22 },
];

// GET all students
app.get("/students", (req, res) => {
  res.json(students);
});

// POST new student
app.post("/students", (req, res) => {
  const newStudent = {
    id: Date.now(),
    ...req.body
  };

  students.push(newStudent);
  res.json(newStudent);
});

// UPDATE student
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  students = students.map((s) =>
    s.id === id ? { ...s, ...req.body } : s
  );

  res.json({ message: "Student updated" });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter((s) => s.id !== id);

  res.json({ message: "Student deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});