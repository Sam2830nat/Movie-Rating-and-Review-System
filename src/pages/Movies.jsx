import React, { useState } from 'react';
import { Star, Clock, Calendar, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const ALL_MOVIES = [
    { id: 1, title: 'Inception', year: 2010, rating: 8.8, genre: 'Sci-Fi', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=500', duration: '148 min' },
    { id: 2, title: 'The Dark Knight', year: 2008, rating: 9.0, genre: 'Action', poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=500', duration: '152 min' },
    { id: 3, title: 'Interstellar', year: 2014, rating: 8.6, genre: 'Drama', poster: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=500', duration: '169 min' },
    { id: 4, title: 'Pulp Fiction', year: 1994, rating: 8.9, genre: 'Crime', poster: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=500', duration: '154 min' },
    { id: 5, title: 'The Matrix', year: 1999, rating: 8.7, genre: 'Sci-Fi', poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=500', duration: '136 min' },
    { id: 6, title: 'Gladiator', year: 2000, rating: 8.5, genre: 'Action', poster: 'https://images.unsplash.com/photo-1559705421-4ae9bf6fabb5?auto=format&fit=crop&q=80&w=500', duration: '155 min' },
    { id: 7, title: 'The Prestige', year: 2006, rating: 8.5, genre: 'Drama', poster: 'https://images.unsplash.com/photo-1485090910240-798835f8d32d?auto=format&fit=crop&q=80&w=500', duration: '130 min' },
    { id: 8, title: 'Django Unchained', year: 2012, rating: 8.4, genre: 'Action', poster: 'https://images.unsplash.com/photo-1533619239233-6280475a634a?auto=format&fit=crop&q=80&w=500', duration: '165 min' },
];

const Movies = () => {
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Crime'];

    const filteredMovies = ALL_MOVIES.filter(movie => {
        const matchesGenre = filter === 'All' || movie.genre === filter;
        const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesGenre && matchesSearch;
    });

    return (
        <div className="container mt-5 pt-4 pb-5">
            <div className="row mb-5">
                <div className="col-lg-6">
                    <h2 className="display-5 fw-bold mb-3 text-dark"><span className="text-danger">|</span> Catalog</h2>
                    <p className="text-muted">Explore our complete collection of masterpieces from every era.</p>
                </div>
                <div className="col-lg-6 d-flex align-items-end justify-content-lg-end">
                    <div className="input-group" style={{ maxWidth: '400px' }}>
                        <span className="input-group-text bg-light border-secondary-subtle text-muted">
                            <Search size={18} />
                        </span>
                        <input
                            type="text"
                            className="form-control bg-light text-dark border-secondary-subtle"
                            placeholder="Search titles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-12">
                    <div className="d-flex gap-2 overflow-auto pb-2 scrollbar-hide">
                        {genres.map(g => (
                            <button
                                key={g}
                                className={`btn btn-sm px-4 rounded-pill transition-all ${filter === g ? 'btn-danger' : 'btn-outline-secondary text-dark border-secondary-subtle'}`}
                                onClick={() => setFilter(g)}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {filteredMovies.length > 0 ? (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {filteredMovies.map(movie => (
                        <div className="col" key={movie.id}>
                            <Link to={`/movie/${movie.id}`} className="text-decoration-none">
                                <div className="card h-100 shadow-sm border-light-subtle position-relative group overflow-hidden bg-white">
                                    <img src={movie.poster} className="card-img-top transition-transform" alt={movie.title} style={{ height: '350px', objectFit: 'cover' }} />
                                    <div className="card-body">
                                        <h6 className="card-title text-dark fw-bold mb-1">{movie.title}</h6>
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <span className="text-muted small d-flex align-items-center"><Calendar size={14} className="me-1" /> {movie.year}</span>
                                            <span className="text-danger small fw-bold d-flex align-items-center"><Star size={14} className="me-1 fill-danger" /> {movie.rating}</span>
                                        </div>
                                        <div className="d-flex gap-2">
                                            <span className="badge bg-light border border-danger text-danger small" style={{ fontSize: '0.7rem' }}>{movie.genre}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-5">
                    <div className="mb-3 text-secondary"><Search size={64} opacity={0.2} /></div>
                    <h4 className="text-dark">No movies found</h4>
                    <p className="text-muted">Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default Movies;
