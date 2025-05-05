import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/UserManagement.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';

// const API_BASE_URL = 'http://localhost:3000/api'; // Updated port to 3000 // may proxy na pala na nakaset dun sa /api

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [userCount, setUserCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await axios.get('api/users/getAllUsers');
                console.log('Fetched users:', response.data);
                setUsers(response.data);
                setError(null);
            } catch (error) {
                setError('Failed to fetch users');
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []); 

    useEffect(() => {
        const fetchUserCount = async () => {
            try {
                const response = await axios.get('api/users/count');
                console.log('Fetched count:', response.data);
                setUserCount(response.data.userCount);
            } catch (error) {
                console.error('Error fetching user count:', error);
            }
        };
        fetchUserCount();
    }, []); 

    const handleDelete = async (email) => {
        try {
            await axios.delete(`/users/deleteUser`, { data: { email } });
           
            // Refresh the user list after deletion
            const response = await axios.get('api/users/getAllUsers');
            setUsers(response.data);
        } catch (error) {
            console.error('Error deleting user:', error);
            setError('Failed to delete user');
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="user-management-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="user-management-bg">
                    <div className="user-management-container">
                        <div className="user-management-header"> 
                            <h1>USERS</h1>
                        </div>
                        <div className="user-count">
                            <p> 
                                <img src={userIcon} className="user-icon" alt="user" />
                                TOTAL USERS <br/> {userCount}
                            </p>
                        </div>
                        <div className="user-list">
                            <table>
                                <thead>
                                    <tr>
                                        <th>NAME</th>
                                        <th>EMAIL</th>
                                        <th>DELETE</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.length === 0 ? (
                                        <tr>
                                            <td colSpan="3">No users found</td>
                                        </tr>
                                    ) : (
                                        users.map((user) => (
                                            <tr key={user._id}>
                                                <td>{user.firstName} {user.lastName}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <button 
                                                        className="action-button" 
                                                        onClick={() => handleDelete(user.email)}
                                                        >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default UserManagement;