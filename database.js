const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./events.db", (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("SQLite Connected");
    }
});

// Events Table
db.run(`
CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT NOT NULL
)
`);

// Registrations Table
db.run(`
CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentName TEXT NOT NULL,
    email TEXT NOT NULL,
    eventId INTEGER,
    FOREIGN KEY(eventId) REFERENCES events(id)
)
`);

module.exports = db;