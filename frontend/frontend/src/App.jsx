import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Bạn tự tạo file css trang trí tùy ý

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);

  // URL của Backend (Lưu ý: dùng localhost vì browser chạy ở máy thật)
  const API_URL = 'http://localhost:5000/users';

  // 1. Lấy dữ liệu khi vào trang
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (error) {
      console.error("Lỗi lấy dữ liệu:", error);
    }
  };

  // 2. Xử lý Thêm hoặc Sửa
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Nếu đang sửa
        await axios.put(`${API_URL}/${editingId}`, { name, email });
        alert("Sửa thành công!");
        setEditingId(null);
      } else {
        // Nếu đang thêm mới
        await axios.post(API_URL, { name, email });
        alert("Thêm thành công!");
      }
      // Reset form và tải lại danh sách
      setName('');
      setEmail('');
      fetchUsers();
    } catch (error) {
      console.error("Lỗi lưu:", error);
    }
  };

  // 3. Xử lý nút Xóa
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchUsers();
      } catch (error) {
        console.error("Lỗi xóa:", error);
      }
    }
  };

  // 4. Xử lý nút Sửa (Đổ dữ liệu lên form)
  const handleEdit = (user) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý User (Docker Demo)</h1>

      {/* Form nhập liệu */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input 
          type="text" 
          placeholder="Tên" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          required 
          style={{ marginRight: "10px" }}
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          style={{ marginRight: "10px" }}
        />
        <button type="submit">
          {editingId ? "Cập nhật User" : "Thêm User"}
        </button>
        {editingId && (
          <button onClick={() => { setEditingId(null); setName(''); setEmail(''); }} style={{marginLeft: "5px"}}>
            Hủy
          </button>
        )}
      </form>

      {/* Danh sách hiển thị */}
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => handleEdit(user)} style={{ marginRight: "5px" }}>Sửa</button>
                <button onClick={() => handleDelete(user.id)} style={{ color: "red" }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;