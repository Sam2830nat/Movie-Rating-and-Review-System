import React, { useState } from 'react';
import { Star, Clock, Tag, Calendar, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_MOVIES = [
    { id: 1, title: 'Inception', year: 2010, rating: 8.8, genre: 'Sci-Fi', poster: 'https://image.tmdb.org/t/p/w500/9gk7Fn9sVAsS969O3wjUbrH0U3C.jpg', duration: '148 min' },
    { id: 2, title: 'The Dark Knight', year: 2008, rating: 9.0, genre: 'Action', poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDp92SKyYw9Y77Y2O3n.jpg', duration: '152 min' },
    { id: 3, title: 'Interstellar', year: 2014, rating: 8.6, genre: 'Drama', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77QvO6Qp96pCOv1oP.jpg', duration: '169 min' },
    { id: 4, title: 'Pulp Fiction', year: 1994, rating: 8.9, genre: 'Crime', poster: 'https://image.tmdb.org/t/p/w500/d5iIl9h9btztU6w7fsIlKghZ9sB.jpg', duration: '154 min' },
    { id: 5, title: 'The Matrix', year: 1999, rating: 8.7, genre: 'Sci-Fi', poster: 'https://image.tmdb.org/t/p/w500/f89U3Y9SJuCYFJj6G0qySxi9eoo.jpg', duration: '136 min' },
    { id: 6, title: 'Gladiator', year: 2000, rating: 8.5, genre: 'Action', poster: 'https://image.tmdb.org/t/p/w500/ty8TGRvS21QcJsSB5YvIUR9MDv3.jpg', duration: '155 min' },
];

const Home = () => {
    const [filter, setFilter] = useState('All');

    return (
        <div className="container mt-4">
            {/* Hero Section */}
            <div className="p-5 mb-4 rounded-3 text-white position-relative overflow-hidden shadow-lg"
                style={{
                    background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://image.tmdb.org/t/p/original/6196S89u9Iitf2m98Y674688H6N.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    minHeight: '400px'
                }}>
                <div className="container-fluid py-5 position-relative" style={{ zIndex: 1 }}>
                    <span className="badge bg-danger mb-3">Trending Now</span>
                    <h1 className="display-4 fw-bold">Discover Your Next Favorite Movie</h1>
                    <p className="col-md-8 fs-5 text-light-50">
                        Browse through thousands of high-rated movies, read authentic reviews from our community, and create your own watchlist.
                    </p>
                    <div className="d-flex gap-3 mt-4">
                        <button className="btn btn-danger btn-lg px-4 d-flex align-items-center"><Play size={20} className="me-2" /> Watch Trailers</button>
                        <button className="btn btn-outline-light btn-lg px-4">Browse All</button>
                    </div>
                </div>
            </div>

            {/* Filter Section */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <h3 className="fw-bold m-0"><span className="text-danger">|</span> Explore Movies</h3>
                <div className="d-flex gap-2">
                    {['All', 'Action', 'Sci-Fi', 'Drama', 'Crime'].map(g => (
                        <button
                            key={g}
                            className={`btn btn-sm ${filter === g ? 'btn-danger' : 'btn-outline-secondary text-white'}`}
                            onClick={() => setFilter(g)}
                        >
                            {g}
                        </button>
                    ))}
                </div>
            </div>

            {/* Movie Grid */}
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                {MOCK_MOVIES.filter(m => filter === 'All' || m.genre === filter).map(movie => (
                    <div className="col" key={movie.id}>
                        <Link to={`/movie/${movie.id}`} className="text-decoration-none">
                            <div className="card h-100 shadow-sm border-0 position-relative group">
                                <img src={movie.poster} className="card-img-top" alt={movie.title} style={{ height: '350px', objectFit: 'cover' }} />
                                <div className="card-body">
                                    <h6 className="card-title text-white fw-bold mb-1">{movie.title}</h6>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="text-gray small d-flex align-items-center"><Calendar size={14} className="me-1" /> {movie.year}</span>
                                        <span className="text-danger small fw-bold d-flex align-items-center"><Star size={14} className="me-1 fill-danger" /> {movie.rating}</span>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <span className="badge bg-dark-red border border-danger text-danger small" style={{ fontSize: '0.7rem' }}>{movie.genre}</span>
                                        <span className="text-gray small d-flex align-items-center" style={{ fontSize: '0.7rem' }}><Clock size={12} className="me-1" /> {movie.duration}</span>
                                    </div>
                                </div>
                                <div className="position-absolute top-0 end-0 m-2">
                                    <button className="btn btn-dark btn-sm rounded-circle opacity-75"><Star size={16} /></button>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
