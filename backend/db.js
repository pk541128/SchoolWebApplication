const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./school.db');

db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    passwordHash TEXT,
    role TEXT
  )`);

  // Courses table
  db.run(`CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    teacherId INTEGER,
    title TEXT,
    description TEXT,
    FOREIGN KEY(teacherId) REFERENCES users(id)
  )`);

  // Quizzes table
  db.run(`CREATE TABLE IF NOT EXISTS quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseId INTEGER,
    question TEXT,
    options TEXT,
    correctAnswer TEXT,
    FOREIGN KEY(courseId) REFERENCES courses(id)
  )`);

  // Progress table
  db.run(`CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentId INTEGER,
    courseId INTEGER,
    status TEXT,
    score INTEGER,
    FOREIGN KEY(studentId) REFERENCES users(id),
    FOREIGN KEY(courseId) REFERENCES courses(id)
  )`);
});

module.exports = db;
