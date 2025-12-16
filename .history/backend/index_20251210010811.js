const mysql = require('mysql2');
// ... các code khác
const connection = mysql.createConnection({
  host: 'mysql_db',       // <--- QUAN TRỌNG: Không dùng 'localhost'
  user: 'root',
  password: 'rootpassword', // Phải khớp với file docker-compose tí nữa
  database: 'my_app_db'
});
// ...