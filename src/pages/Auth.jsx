import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus, AlertCircle } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isLogin) {
            const result = login(username, password);
            if (result.success) {
                navigate(result.role === 'admin' ? '/admin' : '/');
            } else {
                setError(result.message);
            }
        } else {
            signup({ username, name: username });
            navigate('/');
        }
    };

    return (
        <div className="container mt-5 pt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg p-4 border-0" style={{ backgroundColor: 'rgba(26, 0, 0, 0.95)' }}>
                        <div className="text-center mb-4">
                            <h2 className="text-white fw-bold">
                                {isLogin ? <><LogIn className="me-2 text-danger" /> login</> : <><UserPlus className="me-2 text-danger" /> Sign Up</>}
                            </h2>
                            <p className="text-gray">{isLogin ? 'Welcome back! Please login to your account.' : 'Create an account to start reviewing movies.'}</p>
                        </div>

                        {error && (
                            <div className="alert alert-danger d-flex align-items-center" role="alert">
                                <AlertCircle size={18} className="me-2" />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-gray small">Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    placeholder="Enter username"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-gray small">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="Enter password"
                                />
                            </div>
                            <button type="submit" className="btn btn-danger w-100 py-2 fw-bold shadow">
                                {isLogin ? 'LOGIN' : 'SIGN UP'}
                            </button>
                        </form>

                        <div className="text-center mt-4">
                            <p className="text-gray small">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}
                                <button
                                    className="btn btn-link text-danger text-decoration-none fw-bold p-0 ps-1"
                                    onClick={() => setIsLogin(!isLogin)}
                                >
                                    {isLogin ? 'Sign Up' : 'Login'}
                                </button>
                            </p>
                        </div>

                        <div className="mt-3 text-center">
                            <span className="badge bg-secondary opacity-50">Admin Hint: samri / samriunlimited</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
