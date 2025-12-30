import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Film, LayoutDashboard, Search } from 'lucide-react';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
                    <Film className="me-2 text-danger" />
                    <span className="text-dark">MOVIE</span>
                    <span className="text-danger">CENTRAL</span>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/movies">Movies</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">Contact</Link>
                        </li>
                    </ul>

                    <form className="d-flex me-3">
                        <div className="input-group">
                            <input className="form-control bg-light text-dark border-secondary-subtle" type="search" placeholder="Search movies..." aria-label="Search" />
                            <button className="btn btn-outline-danger" type="submit">
                                <Search size={18} />
                            </button>
                        </div>
                    </form>

                    <div className="navbar-nav">
                        {user ? (
                            <div className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                                    <User size={20} className="me-1 text-danger" />
                                    <span className="text-dark">{user.name}</span>
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg">
                                    {user.role === 'admin' && (
                                        <>
                                            <li><Link className="dropdown-item" to="/admin"><LayoutDashboard size={16} className="me-2 text-danger" />Dashboard</Link></li>
                                            <li><hr className="dropdown-divider" /></li>
                                        </>
                                    )}
                                    <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                                    <li><Link className="dropdown-item" to="/watchlist">Watchlist</Link></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item text-danger" onClick={handleLogout}><LogOut size={16} className="me-2" />Logout</button></li>
                                </ul>
                            </div>
                        ) : (
                            <Link className="btn btn-danger btn-sm px-4" to="/login">Login</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
