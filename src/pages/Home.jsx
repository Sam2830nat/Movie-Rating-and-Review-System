import React from 'react';
import { Star, Clock, Calendar, Play, ThumbsUp, Quote, Users, Mail, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURED_MOVIES = [
    { id: 1, title: 'Inception', year: 2010, rating: 8.8, genre: 'Sci-Fi', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=500', duration: '148 min' },
    { id: 2, title: 'The Dark Knight', year: 2008, rating: 9.0, genre: 'Action', poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=500', duration: '152 min' },
    { id: 3, title: 'Interstellar', year: 2014, rating: 8.6, genre: 'Drama', poster: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=500', duration: '169 min' },
];

const TESTIMONIALS = [
    { id: 1, user: 'Sarah J.', text: 'The best place to find honest reviews. Finally a community that cares about cinema!', role: 'Cinephile', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { id: 2, user: 'Marc R.', text: 'I love how clean the interface is. Finding my next movie to watch has never been easier.', role: 'Movie Critic', avatar: 'https://i.pravatar.cc/150?u=marc' },
    { id: 3, user: 'Elena K.', text: 'The rating system is spot on. Its become my daily go-to for movie news and reviews.', role: 'Collector', avatar: 'https://i.pravatar.cc/150?u=elena' },
];

const Home = () => {
    return (
        <div className="pb-5">
            {/* 1. Hero Section (Prominent & First) */}
            <section className="hero-banner position-relative overflow-hidden mb-5" style={{ height: '80vh', minHeight: '600px' }}>
                <div className="position-absolute w-100 h-100"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1600")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: -1
                    }}>
                </div>
                <div className="position-absolute w-100 h-100" style={{ background: 'linear-gradient(to right, #0a0000 30%, transparent 100%), linear-gradient(to top, #0a0000 10%, transparent 50%)', zIndex: 0 }}></div>

                <div className="container h-100 position-relative" style={{ zIndex: 1 }}>
                    <div className="row h-100 align-items-center">
                        <div className="col-lg-7">
                            <span className="badge bg-danger px-3 py-2 mb-4 d-inline-flex align-items-center"><TrendingUp size={16} className="me-2" /> TRENDING ON MOVIE CENTRAL</span>
                            <h1 className="display-2 fw-bold text-white mb-4 line-height-1">Experience Stories Like Never Before</h1>
                            <p className="lead text-light mb-5 fs-4 opacity-75">
                                Join thousands of cinephiles discovering, rating, and discussing the masterpieces that define our generation.
                            </p>
                            <div className="d-flex gap-3">
                                <Link to="/movies" className="btn btn-danger btn-lg px-5 py-3 shadow-lg">Browse Catalog</Link>
                                <button className="btn btn-outline-light btn-lg px-5 py-3">Learn More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Top Rated / Featured Section */}
            <div className="container mb-5 pb-5">
                <div className="d-flex justify-content-between align-items-end mb-4">
                    <div>
                        <h2 className="display-6 fw-bold m-0 text-dark"><span className="text-danger">|</span> Top Picks</h2>
                        <p className="text-muted m-0">Hand-picked masterpieces you can't miss.</p>
                    </div>
                    <Link to="/movies" className="text-danger text-decoration-none fw-bold">View All &rarr;</Link>
                </div>

                <div className="row g-4">
                    {FEATURED_MOVIES.map(movie => (
                        <div className="col-md-4" key={movie.id}>
                            <Link to={`/movie/${movie.id}`} className="text-decoration-none">
                                <div className="card h-100 shadow-sm border-0 position-relative group overflow-hidden">
                                    <img src={movie.poster} className="card-img-top transition-transform" alt={movie.title} style={{ height: '450px', objectFit: 'cover' }} />
                                    <div className="card-img-overlay d-flex flex-column justify-content-end p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)' }}>
                                        <h4 className="text-white fw-bold mb-1">{movie.title}</h4>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="text-light small d-flex align-items-center"><Star size={16} className="me-1 text-danger fill-danger" /> {movie.rating}</span>
                                            <span className="badge border border-danger text-danger">{movie.genre}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Community Stats Section */}
            <section className="bg-light py-5 mb-5 border-top border-bottom border-light-subtle">
                <div className="container">
                    <div className="row text-center g-4 text-dark">
                        <div className="col-md-3">
                            <h2 className="fw-bold mb-0">12k+</h2>
                            <p className="text-muted">Total Movies</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold mb-0">45k+</h2>
                            <p className="text-muted">Reviews Written</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold mb-0">150k+</h2>
                            <p className="text-muted">Registered Users</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="fw-bold mb-0">20+</h2>
                            <p className="text-muted">Awards Won</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. "What Others Say" Section (Testimonials) */}
            <div className="container mb-5 pb-5">
                <div className="text-center mb-5">
                    <h2 className="display-6 fw-bold text-dark"><Quote size={40} className="text-danger mb-3 d-block mx-auto" />What Others Say</h2>
                    <p className="text-muted">Join a community of passionate movie lovers.</p>
                </div>

                <div className="row g-4">
                    {TESTIMONIALS.map(item => (
                        <div className="col-md-4" key={item.id}>
                            <div className="card bg-white border-light-subtle p-4 h-100 shadow-sm">
                                <p className="mb-4 text-dark font-italic">"{item.text}"</p>
                                <div className="mt-auto d-flex align-items-center">
                                    <img src={item.avatar} alt={item.user} className="rounded-circle me-3" style={{ width: '50px', height: '50px' }} />
                                    <div>
                                        <h6 className="mb-0 fw-bold text-dark">{item.user}</h6>
                                        <span className="text-danger small">{item.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 5. Newsletter / CTA Section */}
            <section className="container mb-5">
                <div className="bg-danger rounded-4 p-5 position-relative overflow-hidden text-center shadow-lg">
                    <div className="position-relative" style={{ zIndex: 1 }}>
                        <h2 className="fw-bold mb-3">Ready to Start Your Journey?</h2>
                        <p className="mb-4 opacity-75">Join our newsletter to get weekly movie recommendations and industry insider tips.</p>
                        <div className="row justify-content-center">
                            <div className="col-md-6 col-lg-5">
                                <div className="input-group">
                                    <span className="input-group-text bg-white border-0"><Mail size={20} className="text-danger" /></span>
                                    <input type="email" className="form-control border-0 py-3" placeholder="Enter your email" />
                                    <button className="btn btn-dark px-4">Subscribe</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="position-absolute top-0 end-0 m-n5 opacity-10">
                        <Users size={300} />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
