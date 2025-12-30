import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, History, Settings, Key, LogOut, Camera } from 'lucide-react';

const Profile = () => {
    const { user, logout } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    const activity = [
        { id: 1, action: 'Rated "Inception"', date: '2 hours ago', rating: 5 },
        { id: 2, action: 'Added "The Matrix" to watchlist', date: '1 day ago' },
        { id: 3, action: 'Reviewed "Interstellar"', date: '3 days ago' },
    ];

    if (!user) return <div className="container mt-5 pt-5 text-center">Please login to view profile</div>;

    return (
        <div className="container mt-5 pt-5">
            <div className="row g-4">
                {/* Sidebar */}
                <div className="col-lg-3">
                    <div className="card bg-white border-light-subtle p-4 text-center shadow-sm">
                        <div className="position-relative d-inline-block mx-auto mb-3">
                            <div className="bg-danger rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '100px', height: '100px' }}>
                                <User size={60} className="text-white" />
                            </div>
                            <button className="btn btn-light btn-sm rounded-circle position-absolute bottom-0 end-0 border-light-subtle shadow-sm">
                                <Camera size={14} className="text-danger" />
                            </button>
                        </div>
                        <h5 className="fw-bold mb-1 text-dark">{user.name}</h5>
                        <p className="text-muted small mb-3">@{user.username}</p>
                        <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'} mb-4 shadow-sm`}>
                            {user.role.toUpperCase()}
                        </span>

                        <div className="list-group list-group-flush bg-transparent text-start">
                            <button className="list-group-item bg-transparent text-dark border-light-subtle border-opacity-25 d-flex align-items-center py-3 px-0">
                                <Settings size={18} className="me-3 text-danger" /> Account Settings
                            </button>
                            <button className="list-group-item bg-transparent text-dark border-light-subtle border-opacity-25 d-flex align-items-center py-3 px-0">
                                <Key size={18} className="me-3 text-danger" /> Change Password
                            </button>
                            <button className="list-group-item bg-transparent text-danger border-0 d-flex align-items-center py-3 px-0 fw-bold" onClick={logout}>
                                <LogOut size={18} className="me-3 text-danger" /> Logout
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-lg-9">
                    <div className="card bg-white border-light-subtle p-4 mb-4 shadow-sm">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold m-0 text-dark">Profile Details</h4>
                            <button className="btn btn-outline-danger btn-sm px-4" onClick={() => setIsEditing(!isEditing)}>
                                {isEditing ? 'Save Changes' : 'Edit Profile'}
                            </button>
                        </div>

                        <div className="row g-4 text-dark">
                            <div className="col-md-6">
                                <label className="form-label text-muted small">Full Name</label>
                                <input type="text" className="form-control bg-light border-light-subtle" defaultValue={user.name} disabled={!isEditing} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small">Email Address</label>
                                <input type="email" className="form-control bg-light border-light-subtle" defaultValue={`${user.username}@example.com`} disabled={!isEditing} />
                            </div>
                            <div className="col-12">
                                <label className="form-label text-muted small">Bio</label>
                                <textarea className="form-control bg-light border-light-subtle" rows="3" placeholder="Tell us about your movie taste..." disabled={!isEditing}></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="card bg-white border-light-subtle p-4 shadow-sm">
                        <h4 className="fw-bold mb-4 d-flex align-items-center text-dark"><History size={24} className="text-danger me-2" /> Recent Activity</h4>
                        <div className="timeline">
                            {activity.map(item => (
                                <div key={item.id} className="d-flex gap-3 mb-4 last-child-mb-0 text-dark">
                                    <div className="bg-danger p-2 rounded-circle mt-1" style={{ height: 'fit-content' }}>
                                        <div className="bg-white rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-1">{item.action}</h6>
                                        <p className="text-muted small mb-0">{item.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
