import { NavLink } from "react-router-dom";
import './Navigation.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useState } from "react";


function Navigation({isAdmin}) {

    const [justify, setjustify] = useState(false);

    return (
        <div className="nav">
            <nav>
                <div className="logo"></div>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/signup'>Sign Up</NavLink>
                <NavLink to='register'>Register</NavLink>
                <NavLink to='/admin'>Admin</NavLink>
                {isAdmin && <NavLink to="/users">Users</NavLink>}
                <div className="last-icon">
                    <i class="bi bi-justify" onClick={() => setjustify(!justify)}></i>
                </div>
            </nav>
            {justify && (
                <div className="justifyItems">
                    <div className="exitBtn" onClick={() => setjustify(!justify)}>
                        <i class="bi bi-x-square"></i>
                    </div>
                    <NavLink to='/'>Home</NavLink>
                    <NavLink to='/signin'>Sign In</NavLink>
                    <NavLink to='register'>Register</NavLink>
                    <NavLink className='admin' to='/admin'>Admin</NavLink>
                </div>
            )}
        </div>
    )
};

export default Navigation;