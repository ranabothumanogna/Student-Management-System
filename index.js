import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());

// Read DB
const readData = () => {
  const data = fs.readFileSync("db.json", "utf-8");
  return JSON.parse(data);
};

// Write DB
const writeData = (data) => {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
};

// ✅ ROOT ROUTE (THIS FIXES Cannot GET /)
app.get("/", (req, res) => {
  res.send("Student Management System API is running");
});

// GET all students
app.get("/students", (req, res) => {
  const data = readData();
  res.json(data.students);
});

// POST add student
app.post("/students", (req, res) => {
  const { name, course, year } = req.body;

  if (!name || !course || !year) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const data = readData();

  const newStudent = {
    id: Date.now(),
    name,
    course,
    year
  };

  data.students.push(newStudent);
  writeData(data);

  res.status(201).json({ message: "Student added", student: newStudent });
});

// PUT update student
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const data = readData();

  const student = data.students.find(s => s.id === Number(id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, course, year } = req.body;
  if (name) student.name = name;
  if (course) student.course = course;
  if (year) student.year = year;

  writeData(data);
  res.json({ message: "Student updated", student });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  const data = readData();

  const index = data.students.findIndex(s => s.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  data.students.splice(index, 1);
  writeData(data);

  res.json({ message: "Student deleted" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
