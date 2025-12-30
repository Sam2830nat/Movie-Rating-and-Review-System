import React, { useState } from 'react';
import {
    Users, Film, Star, TrendingUp, Plus, Edit, Trash2,
    Search, Shield, CheckCircle, XCircle
} from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('movies');
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Mock data
    const movies = [
        { id: 1, title: 'Inception', genre: 'Sci-Fi', rating: 8.8, status: 'Published' },
        { id: 2, title: 'The Matrix', genre: 'Action', rating: 8.7, status: 'Published' },
        { id: 3, title: 'Gladiator', genre: 'Action', rating: 8.5, status: 'Draft' },
    ];

    const users = [
        { id: 1, name: 'Samri Admin', username: 'samri', role: 'admin', status: 'Active' },
        { id: 2, name: 'John Doe', username: 'john_d', role: 'user', status: 'Active' },
        { id: 3, name: 'Jane Smith', username: 'jane_s', role: 'user', status: 'Blocked' },
    ];

    const handleEdit = (item) => {
        setEditingItem(item);
        setShowModal(true);
    };

    const handleAdd = () => {
        setEditingItem(null);
        setShowModal(true);
    };

    return (
        <div className="container-fluid mt-4 px-4 pb-5">
            <div className="row g-4 mb-5">
                <div className="col-md-3">
                    <div className="card bg-primary-red p-4 border-0 shadow-sm border-start border-danger border-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-gray mb-1">Total Movies</h6>
                                <h3 className="fw-bold m-0">1,250</h3>
                            </div>
                            <Film className="text-danger opacity-50" size={40} />
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-primary-red p-4 border-0 shadow-sm border-start border-primary border-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-gray mb-1">Total Users</h6>
                                <h3 className="fw-bold m-0">5,420</h3>
                            </div>
                            <Users className="text-primary opacity-50" size={40} />
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-primary-red p-4 border-0 shadow-sm border-start border-warning border-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-gray mb-1">Avg Rating</h6>
                                <h3 className="fw-bold m-0">4.2</h3>
                            </div>
                            <Star className="text-warning opacity-50" size={40} />
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-primary-red p-4 border-0 shadow-sm border-start border-success border-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="text-gray mb-1">Reviews Today</h6>
                                <h3 className="fw-bold m-0">85</h3>
                            </div>
                            <TrendingUp className="text-success opacity-50" size={40} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="card bg-primary-red border-secondary shadow-lg overflow-hidden">
                <div className="card-header bg-dark border-secondary p-0">
                    <div className="d-flex">
                        <button
                            className={`btn px-4 py-3 rounded-0 border-0 ${activeTab === 'movies' ? 'bg-danger text-white' : 'text-gray'}`}
                            onClick={() => setActiveTab('movies')}
                        >
                            Movies Management
                        </button>
                        <button
                            className={`btn px-4 py-3 rounded-0 border-0 ${activeTab === 'users' ? 'bg-danger text-white' : 'text-gray'}`}
                            onClick={() => setActiveTab('users')}
                        >
                            User Management
                        </button>
                        <button
                            className={`btn px-4 py-3 rounded-0 border-0 ${activeTab === 'reviews' ? 'bg-danger text-white' : 'text-gray'}`}
                            onClick={() => setActiveTab('reviews')}
                        >
                            Recent Reviews
                        </button>
                    </div>
                </div>
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold m-0">Manage {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h4>
                        <button className="btn btn-danger d-flex align-items-center" onClick={handleAdd}>
                            <Plus size={18} className="me-2" /> CREATE NEW {activeTab.toUpperCase().slice(0, -1)}
                        </button>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-dark table-hover align-middle border-secondary">
                            <thead>
                                <tr className="text-gray">
                                    {activeTab === 'movies' ? (
                                        <>
                                            <th>Movie Title</th>
                                            <th>Genre</th>
                                            <th>Rating</th>
                                            <th>Status</th>
                                            <th className="text-center">Actions</th>
                                        </>
                                    ) : (
                                        <>
                                            <th>User Name</th>
                                            <th>Username</th>
                                            <th>Role</th>
                                            <th>Status</th>
                                            <th className="text-center">Actions</th>
                                        </>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {activeTab === 'movies' ? movies.map(movie => (
                                    <tr key={movie.id}>
                                        <td><span className="fw-bold">{movie.title}</span></td>
                                        <td><span className="badge bg-secondary opacity-75">{movie.genre}</span></td>
                                        <td><span className="text-warning"><Star size={14} className="fill-warning me-1" /> {movie.rating}</span></td>
                                        <td><span className={`badge ${movie.status === 'Published' ? 'bg-success' : 'bg-warning'}`}>{movie.status}</span></td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleEdit(movie)}><Edit size={16} /></button>
                                            <button className="btn btn-sm btn-outline-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                )) : users.map(user => (
                                    <tr key={user.id}>
                                        <td><span className="fw-bold">{user.name}</span></td>
                                        <td><span className="text-gray small">{user.username}</span></td>
                                        <td><span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{user.role}</span></td>
                                        <td><span className={`badge ${user.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>{user.status}</span></td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleEdit(user)}><Edit size={16} /></button>
                                            <button className="btn btn-sm btn-outline-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* CRUD Modal */}
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">{editingItem ? 'Edit' : 'Add New'} {activeTab.slice(0, -1)}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <form>
                                    {activeTab === 'movies' ? (
                                        <>
                                            <div className="mb-3">
                                                <label className="form-label small">Movie Title</label>
                                                <input type="text" className="form-control" defaultValue={editingItem?.title} placeholder="Enter title" />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label small">Genre</label>
                                                <select className="form-select" defaultValue={editingItem?.genre}>
                                                    <option>Action</option>
                                                    <option>Sci-Fi</option>
                                                    <option>Drama</option>
                                                    <option>Comedy</option>
                                                </select>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label small">Poster URL</label>
                                                <input type="text" className="form-control" placeholder="https://..." />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="mb-3">
                                                <label className="form-label small">Full Name</label>
                                                <input type="text" className="form-control" defaultValue={editingItem?.name} placeholder="Enter name" />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label small">Role</label>
                                                <select className="form-select" defaultValue={editingItem?.role}>
                                                    <option value="user">User</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label small">Status</label>
                                                <select className="form-select" defaultValue={editingItem?.status}>
                                                    <option>Active</option>
                                                    <option>Blocked</option>
                                                </select>
                                            </div>
                                        </>
                                    )}
                                </form>
                            </div>
                            <div className="modal-footer border-0 px-4 pb-4">
                                <button type="button" className="btn btn-outline-light px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="button" className="btn btn-danger px-4" onClick={() => setShowModal(false)}>
                                    {editingItem ? 'Update Changes' : 'Create Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
