const express = require('express');
const cors = require('cors');
const path = require('path');
const articleRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Маршрути
app.use('/api/articles', articleRoutes);

// Обслуговування frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущено на порті ${PORT}`);
    console.log(`📝 Перейди за посиланням: http://localhost:${PORT}`);
});