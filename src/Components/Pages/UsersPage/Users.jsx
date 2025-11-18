import React, { useEffect, useReducer } from "react";
import "./Users.css";
import { GET_USERS } from "./Type";
import reducer from "./reducer";
import { DELETE_USER } from "./Type";

const initialState = [];

function Users() {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then((res) => res.json())
            .then((data) =>
                dispatch({
                    type: GET_USERS,
                    payload: data.users,
                })
            );
    }, []);

    const handleDelete = (id) => {
        dispatch({ type: DELETE_USER, payload: id });
    };


    return (
        <div className="users">
            <h2>All Users</h2>
            <div className="tableWrapper">
                <table className="usersTable">
                    <thead>
                        <tr>
                            <th>Avatar</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Birth Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {state.map((user) => (
                            <tr key={user.id}>
                                <td><img src={user.image} alt={user.firstName} className="avatar" /></td>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.age}</td>
                                <td>{user.gender}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.birthDate}</td>
                                <td>
                                    <button className="delete" onClick={() => handleDelete(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Users;
