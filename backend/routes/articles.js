const express = require('express');
const router = express.Router();
const db = require('../database/database');

// Отримати всі статті
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM articles ORDER BY id DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Отримати одну статтю
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM articles WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json(row || {});
    });
});

// Створити статтю
router.post('/', (req, res) => {
    const { title, content, image } = req.body;
    const sql = 'INSERT INTO articles (title, content, image, date) VALUES (?, ?, ?, ?)';
    
    db.run(sql, [title, content, image, new Date().toISOString()], function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ 
            id: this.lastID,
            message: 'Статтю успішно створено!'
        });
    });
});

// Оновити статтю
router.put('/:id', (req, res) => {
    const { title, content, image } = req.body;
    const sql = 'UPDATE articles SET title = ?, content = ?, image = ? WHERE id = ?';
    
    db.run(sql, [title, content, image, req.params.id], function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ 
            message: 'Статтю успішно оновлено!',
            changes: this.changes
        });
    });
});

// Видалити статтю
router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM articles WHERE id = ?';
    
    db.run(sql, [req.params.id], function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ 
            message: 'Статтю успішно видалено!',
            changes: this.changes
        });
    });
});

module.exports = router;