import { useState } from 'react';
import UserForm from './components/UserForm.jsx';
import UserTable from './components/UserTable.jsx';
import { initialUsers } from './data/users.js';

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);
  const [search, setSearch] = useState('');

  // Create and Update
  function handleSave(data) {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u)));
      setEditingUser(null);
    } else {
      const nextId = Math.max(0, ...users.map((u) => u.id)) + 1;
      setUsers([...users, { id: nextId, ...data }]);
    }
  }

  // Delete
  function handleDelete(id) {
    if (!window.confirm('Delete this user?')) return;
    setUsers(users.filter((u) => u.id !== id));
    if (editingUser?.id === id) setEditingUser(null);
  }

  // Read (with search)
  const query = search.trim().toLowerCase();
  const visibleUsers = users.filter((u) =>
    `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(query)
  );

  return (
    <main className="container">
      <h1>User Management</h1>

      {/* The key resets the form when the user being edited changes */}
      <UserForm
        key={editingUser?.id ?? 'new'}
        user={editingUser}
        onSave={handleSave}
        onCancel={() => setEditingUser(null)}
      />

      <input
        className="search"
        type="search"
        aria-label="Search users"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserTable users={visibleUsers} onEdit={setEditingUser} onDelete={handleDelete} />
    </main>
  );
}
