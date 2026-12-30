import { useState } from 'react';

const emptyForm = { name: '', email: '', role: 'Viewer' };

export default function UserForm({ user, onSave, onCancel }) {
  const [form, setForm] = useState(
    user ? { name: user.name, email: user.email, role: user.role } : emptyForm
  );
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) {
      setError('Name and email are required.');
      return;
    }
    onSave({ name, email, role: form.role });
    setForm(emptyForm);
    setError('');
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" aria-label="Name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" aria-label="Email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <select name="role" aria-label="Role" value={form.role} onChange={handleChange}>
        <option>Admin</option>
        <option>Editor</option>
        <option>Viewer</option>
      </select>
      <button type="submit">{user ? 'Update' : 'Add'}</button>
      {user && (
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
      {error && <p className="error">{error}</p>}
    </form>
  );
}
