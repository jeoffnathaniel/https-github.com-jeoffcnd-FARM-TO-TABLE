import React, { useEffect, useState, useRef } from 'react';
import Header from '../components/Header';
import defaultPic from '../assets/default pic.jpeg';
import axios from 'axios';
import '../css/Profile.css';
import Footer from '../components/Footer';

function Profile() {
    const userEmail = localStorage.getItem('userEmail');
    const [firstName, setFirstName] = useState('');
    const [middleName, setMiddleName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [profilePic, setProfilePic] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (!userEmail) return;
        axios.get(`/api/users/getUser?email=${userEmail}`)
            .then(res => {
                setFirstName(res.data.firstName || '');
                setMiddleName(res.data.middleName || '');
                setLastName(res.data.lastName || '');
                setEmail(res.data.email || '');
                setProfilePic(res.data.profilePic || '');
            })
            .catch(() => {});
    }, [userEmail]);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSelectImage = (e) => {
        e.preventDefault();
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);
        let imageUrl = profilePic;
        try {
            if (image) {
                const formData = new FormData();
                formData.append('image', image);
                const uploadRes = await axios.post('/api/upload', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                imageUrl = uploadRes.data.secure_url;
            }
            await axios.put('/api/users/me', {
                email,
                firstName,
                middleName,
                lastName,
                profilePic: imageUrl
            });
            setProfilePic(imageUrl);
            setSuccess('Profile updated successfully!');
        } catch (err) {
            setError('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Header />
            <div className="profile-outer-container">
                <div className="profile-main-card">
                    <div className="profile-header-row">
                        <img
                            src={imagePreview || profilePic || defaultPic}
                            alt="Profile"
                            className="profile-avatar"
                        />
                        <div>
                        <h2 className="profile-title">My Profile</h2>
                            <div className="profile-edit-label">
                                <span role="img" aria-label="edit"></span> Edit Profile
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleSave} className="profile-form-row">
                        <div className="profile-form-main">
                        <div className="profile-form-group">
                                <label className="profile-form-label">Email</label>
                                <span>{email}</span>
                            </div>
                            <div className="profile-form-group">
                                <label className="profile-form-label">First Name</label>
                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={e => setFirstName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="profile-form-group">
                                <label className="profile-form-label">Middle Name</label>
                                <input
                                    type="text"
                                    value={middleName}
                                    onChange={e => setMiddleName(e.target.value)}
                                />
                            </div>
                            <div className="profile-form-group">
                                <label className="profile-form-label">Last Name</label>
                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={e => setLastName(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="profile-save-btn" disabled={loading}>
                                {loading ? 'Saving...' : 'Save'}
                            </button>
                            {error && <div className="profile-error-msg">{error}</div>}
                            {success && <div className="profile-success-msg">{success}</div>}
                        </div>
                        <div className="profile-form-side">
                            <img
                                src={imagePreview || profilePic || defaultPic}
                                alt="Profile Preview"
                                className="profile-avatar-large"
                            />
                            <label htmlFor="profilePicUpload">
                                <button type="button" className="profile-select-img-btn" onClick={handleSelectImage}>
                                    Select Image
                                </button>
                            </label>
                            <input
                                id="profilePicUpload"
                                type="file"
                                accept="image/jpeg,image/png"
                                style={{ display: 'none' }}
                                onChange={handleFileChange}
                                ref={fileInputRef}
                            />
                            <div className="profile-file-info">File size: maximum 1 MB</div>
                            <div className="profile-file-info">File extension: .JPEG, .PNG</div>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Profile;