import { useState } from 'react';
import './Signup.css';

function Signup() {

    const handleSubmit = (e) => {
        e.preventDefault();
        const [name, email, password] = e.target;

        fetch('http://localhost:3005/signup', {
            method:"POST",
            body:JSON.stringify({
                "id":'',
                "name":name.value,
                "email":email.value,
                "password":password.value
            })
        });

        e.target.reset();
    };

    return (
        <div className="signup">
            <form className='signupForm' onSubmit={handleSubmit}>
                <h1>Sign Up</h1>
                <input type="text" id='name' placeholder='Name' />
                <input type="email" id='email' placeholder='Email' />
                <input type="password" id='password' placeholder='Password' />
                <button type='submit' className='submit'>Sign Up</button>
            </form>
        </div>
    )
};

export default Signup;