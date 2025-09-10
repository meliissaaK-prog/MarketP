const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'shop_user', 
    password: '12345', 
    database: 'fasco_shop'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Все поля обязательны' });
    }

    try {
        const [existingUser] = await db.promise().query(
            'SELECT * FROM users WHERE username = ? OR email = ?', 
            [username, email]
        );
        
        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'Пользователь с таким именем или email уже существует' });
        }

        const hashedPassword = password; 
        
        const [result] = await db.promise().query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );
        
        res.json({ success: true, userId: result.insertId });
    } catch (err) {
        console.error('Ошибка регистрации:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Имя пользователя и пароль обязательны' });
    }

    try {

        const [users] = await db.promise().query(
            'SELECT * FROM users WHERE username = ?', 
            [username]
        );
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Неверные учетные данные' });
        }
        
        const user = users[0];
        
        if (password !== user.password) { 
            return res.status(401).json({ error: 'Неверные учетные данные' });
        }
        

        res.json({ 
            success: true, 
            user: { 
                id: user.id, 
                username: user.username,
                email: user.email
            }
        });
    } catch (err) {
        console.error('Ошибка авторизации:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/user/:id', async (req, res) => {
    try {
        const [users] = await db.promise().query(
            'SELECT id, username, email FROM users WHERE id = ?', 
            [req.params.id]
        );
        
        if (users.length === 0) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
        
        res.json(users[0]);
    } catch (err) {
        console.error('Ошибка получения пользователя:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/reviews', (req, res) => {
    db.query('SELECT * FROM reviews ORDER BY created_at DESC', (err, results) => {
        if (err) {
            console.error('Error fetching reviews:', err);
            return res.status(500).json({ error: 'Error fetching reviews' });
        }
        res.json(results);
    });
});

app.post('/api/reviews', (req, res) => {
    const { rating, comment } = req.body;
    
    if (!rating || !comment) {
        return res.status(400).json({ error: 'Rating and comment are required' });
    }

    db.query(
        'INSERT INTO reviews (product_id, rating, comment) VALUES (?, ?, ?)',
        [1, rating, comment],
        (err, results) => {
            if (err) {
                console.error('Error adding review:', err);
                return res.status(500).json({ error: 'Error adding review' });
            }
            
            db.query('SELECT * FROM reviews WHERE id = ?', [results.insertId], (err, review) => {
                if (err) {
                    console.error('Error fetching new review:', err);
                    return res.status(500).json({ error: 'Error fetching new review' });
                }
                res.status(201).json(review[0]);
            });
        }
    );
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});