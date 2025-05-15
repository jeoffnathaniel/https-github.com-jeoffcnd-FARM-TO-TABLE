import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/UserManagement.css';
import HeaderAdmin from '../../components/HeaderAdmin';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';


const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [userCount, setUserCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [confirmDeleteEmail, setConfirmDeleteEmail] = useState(null);
    const [errorModalMessage, setErrorModalMessage] = useState(null);


    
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

    // const handleDelete = async (email) => {
    //     try {
    //         // await axios.delete(`/users/deleteUser`, { data: { email } });
    //         await axios.post('/api/users/deleteUser', { email });

           
    //         // refresh the user list after deletion
    //         const response = await axios.get('api/users/getAllUsers');
    //         setUsers(response.data);
    //     } catch (error) {
    //         console.error('Error deleting user:', error);
    //         setError('Failed to delete user');
    //     }
    // };

    const closeErrorModal = () => {
        setErrorModalMessage(null);
    };


   const confirmDelete = async () => {
    try {
        const response = await axios.post('/api/users/deleteUser', { email: confirmDeleteEmail });

        if (response.data.deleted) {
            
            const usersResponse = await axios.get('api/users/getAllUsers');
            setUsers(usersResponse.data);
            setError(null);
            
        } else {
            
            setErrorModalMessage(response.data.message || 'Failed to delete user');
        }

    } catch (error) {
        const message = error.response?.data?.message || 'Failed to delete user';
        setErrorModalMessage(message);
    } finally {
        setConfirmDeleteEmail(null);
    }
    };


    const cancelDelete = () => {
        setConfirmDeleteEmail(null);
    };


    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="user-management-page">
            <HeaderAdmin />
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


                        {error && (
                            <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
                            {error}
                            </div>
                        )}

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
                                                <td>{user.firstName} {user.middleName} {user.lastName}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <button 
                                                        className="action-button" 
                                                        onClick={() => setConfirmDeleteEmail(user.email)}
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


            {confirmDeleteEmail && (
                <div className="confirm-delete-overlay">
                    <div className="confirm-delete-modal">
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete this user?</p>
                        <div className="confirm-delete-buttons">
                            <button
                                onClick={cancelDelete}
                                className="confirm-delete-cancel"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="confirm-delete-confirm"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {errorModalMessage && (
                <div className="error-modal-overlay">
                    <div className="error-modal">
                        <h3>Error</h3>
                        <p>{errorModalMessage}</p>
                        <button onClick={closeErrorModal} className="error-modal-close-button">
                            Close
                        </button>
                    </div>
                </div>
            )}


            
        </div>
    );
}

export default UserManagement;