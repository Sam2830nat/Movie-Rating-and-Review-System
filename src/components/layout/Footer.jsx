import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Film } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white mt-5 pt-5 pb-4 border-top border-secondary" style={{ backgroundColor: '#0a0000' }}>
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-4">
                        <Link className="navbar-brand fw-bold d-flex align-items-center mb-3" to="/">
                            <Film className="me-2 text-danger" />
                            <span>MOVIE CENTRAL</span>
                        </Link>
                        <p className="text-gray small">
                            Your ultimate destination for movie ratings, reviews, and discovery. Explore the latest releases and join our community of movie enthusiasts.
                        </p>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-white hover-danger"><Facebook size={20} /></a>
                            <a href="#" className="text-white hover-danger"><Twitter size={20} /></a>
                            <a href="#" className="text-white hover-danger"><Instagram size={20} /></a>
                            <a href="#" className="text-white hover-danger"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div className="col-md-2 mb-4">
                        <h5 className="mb-3 text-danger">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-gray text-decoration-none small">Home</Link></li>
                            <li><Link to="/movies" className="text-gray text-decoration-none small">Movies</Link></li>
                            <li><Link to="/about" className="text-gray text-decoration-none small">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray text-decoration-none small">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-md-2 mb-4">
                        <h5 className="mb-3 text-danger">Legal</h5>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-gray text-decoration-none small">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray text-decoration-none small">Terms of Service</a></li>
                            <li><a href="#" className="text-gray text-decoration-none small">Cookie Policy</a></li>
                        </ul>
                    </div>

                    <div className="col-md-4 mb-4">
                        <h5 className="mb-3 text-danger">Newsletter</h5>
                        <p className="text-gray small">Subscribe to get latest updates and movie news.</p>
                        <div className="input-group mb-3">
                            <input type="text" className="form-control bg-dark border-secondary text-white border-end-0" placeholder="Email address" />
                            <button className="btn btn-danger border-start-0" type="button">Join</button>
                        </div>
                    </div>
                </div>
                <hr className="bg-secondary" />
                <div className="text-center text-gray small mt-4">
                    &copy; {new Date().getFullYear()} Movie Central. All rights reserved. Built with React & Bootstrap.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
