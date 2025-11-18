import { useNavigate } from 'react-router-dom';
import './Register.css';
import { useState } from 'react';

function Register() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch('http://localhost:3005/signup')
      .then((res) => res.json())
      .then((users) => {
        const foundUser = users.find(
          (user) => user.name === name && user.password === password
        );

        if (foundUser) {
          setTimeout(() => {
            navigate('/')
          }, 1000)
        } else if (!foundUser) {
          setTimeout(() => {
            setError('Invalid Login or Password')
          }, 1000);
        } else if (name || password === '') {
          return;
        };
      });


    setError('');
  };


  return (
    <div className="register">
      <form className="registerForm" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <input
          type="text"
          id="name"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          id="password"
          placeholder="Enter your password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="submit">Login</button>
        <p className='error'>{error}</p>
      </form>
    </div>
  );
};

export default Register;
