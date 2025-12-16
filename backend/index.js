const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); // Cho phép Frontend gọi API
app.use(express.json()); // Để đọc được dữ liệu JSON gửi lên

// Cấu hình kết nối Database
// LƯU Ý: host phải là tên service trong docker-compose ('mysql_db')
const db = mysql.createPool({
    host: 'mysql_db', 
    user: 'root',
    password: 'rootpassword',
    database: 'my_app_db'
});

// 1. Lấy danh sách (READ)
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json(result);
    });
});

// 2. Thêm mới (CREATE)
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.query(sql, [name, email], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Thêm thành công", id: result.insertId });
    });
});

// 3. Cập nhật (UPDATE)
app.put('/users/:id', (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    db.query(sql, [name, email, id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Sửa thành công" });
    });
});

// 4. Xóa (DELETE)
app.delete('/users/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM users WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Xóa thành công" });
    });
});

app.listen(5000, () => {
    console.log("Backend đang chạy ở port 5000");
});