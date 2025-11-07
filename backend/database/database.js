const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'blog.db');
const db = new sqlite3.Database(dbPath);

// Створення таблиці
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        image TEXT,
        date TEXT NOT NULL
    )`);

    // Додаємо тестові дані
    const testData = db.get("SELECT COUNT(*) as count FROM articles", (err, row) => {
        if (row.count === 0) {
            const insert = db.prepare("INSERT INTO articles (title, content, image, date) VALUES (?, ?, ?, ?)");
            insert.run("Ласкаво просимо до блогу!", "Це перша стаття у вашому блозі. Ви можете її редагувати або видалити.", "welcome.jpg", new Date().toISOString());
            insert.run("Як працює цей блог", "Тут ви можете додавати свої статті, редагувати їх та видаляти. Все просто!", "blog.jpg", new Date().toISOString());
            insert.finalize();
            console.log("📊 Тестові дані додані до бази даних");
        }
    });
});

console.log("📊 База даних підключена");
module.exports = db;