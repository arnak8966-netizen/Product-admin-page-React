import { useState } from 'react';
import './Admin.css';
import { useNavigate } from 'react-router-dom';

function Admin({ setIsAdmin }) {
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === 'Admin' && password === 'Admin123') {
      setError('');
      setTimeout(() => {
        setIsAdmin(true);
        navigate('/');
      }, 1000);
    } else {
      setError('Invalid Login or Password');
    }
  };

  return (
    <div className="admin">
      <form className="adminForm" onSubmit={handleSubmit}>
        <h1>Admin Login</h1>
        <input
          type="text"
          id="name"
          value={name}
          placeholder="Admin Login"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          id="password"
          value={password}
          placeholder="Admin Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="submit" type="submit">
          Submit
        </button>
        <p className="error">{error}</p>
      </form>
    </div>
  );
}

export default Admin;
