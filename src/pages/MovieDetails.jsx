import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, Calendar, Play, Plus, ThumbsUp, MessageSquare } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const [userRating, setUserRating] = useState(0);

    // Mock data for specific movie
    const movie = {
        title: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        year: 2010,
        rating: 8.8,
        genre: 'Sci-Fi, Action, Adventure',
        duration: '2h 28m',
        director: 'Christopher Nolan',
        cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
        poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800',
        backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1600',
        trailer: 'https://www.youtube.com/embed/YoHD9XEInc0'
    };

    const reviews = [
        { id: 1, user: 'CinemaFan', rating: 5, date: '2 days ago', text: 'An absolute masterpiece. The concept of dreams within dreams is mind-blowing.' },
        { id: 2, user: 'NolanLover', rating: 4, date: '1 week ago', text: 'Great visuals and soundtrack. Hans Zimmer is a genius.' }
    ];

    return (
        <div className="pb-5">
            {/* Backdrop Section */}
            <div className="position-relative overflow-hidden" style={{ height: '60vh' }}>
                <img src={movie.backdrop} className="w-100 h-100" style={{ objectFit: 'cover' }} alt="backdrop" />
                <div className="position-absolute bottom-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, #ffffff, transparent)' }}></div>
            </div>

            <div className="container mt-n5 position-relative" style={{ marginTop: '-150px', zIndex: 10 }}>
                <div className="row">
                    <div className="col-md-4 col-lg-3">
                        <img src={movie.poster} className="img-fluid rounded-4 shadow-lg border border-secondary mb-4" alt={movie.title} />
                    </div>
                    <div className="col-md-8 col-lg-9 text-dark d-flex flex-column justify-content-end pb-3">
                        <h1 className="display-3 fw-bold mb-1">{movie.title}</h1>
                        <div className="d-flex align-items-center gap-3 mb-3 text-muted">
                            <span className="d-flex align-items-center"><Calendar size={18} className="me-1 text-danger" /> {movie.year}</span>
                            <span className="d-flex align-items-center"><Clock size={18} className="me-1 text-danger" /> {movie.duration}</span>
                            <span className="d-flex align-items-center"><Star size={18} className="me-1 text-warning fill-warning" /> {movie.rating} / 10</span>
                        </div>
                        <p className="lead mb-4 col-lg-8 text-secondary">{movie.description}</p>
                        <div className="d-flex gap-3">
                            <button className="btn btn-danger btn-lg px-4 d-flex align-items-center"><Play size={20} className="me-2" /> Watch Trailer</button>
                            <button className="btn btn-outline-dark btn-lg px-4 d-flex align-items-center"><Plus size={20} className="me-2" /> Watchlist</button>
                        </div>
                    </div>
                </div>

                <div className="row mt-5">
                    <div className="col-lg-8">
                        <div className="bg-white p-4 rounded-4 mb-4 border border-light-subtle shadow-sm">
                            <h4 className="fw-bold mb-4 text-dark">Movie Info</h4>
                            <div className="row g-4">
                                <div className="col-md-6 text-dark">
                                    <p className="text-muted mb-1">Director</p>
                                    <p className="fw-bold">{movie.director}</p>
                                </div>
                                <div className="col-md-6 text-dark">
                                    <p className="text-muted mb-1">Genre</p>
                                    <p className="fw-bold">{movie.genre}</p>
                                </div>
                                <div className="col-12 text-dark">
                                    <p className="text-muted mb-1">Cast</p>
                                    <p className="fw-bold">{movie.cast}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-5 text-dark">
                            <h4 className="fw-bold mb-4 d-flex align-items-center"><Play size={24} className="text-danger me-2" /> Official Trailer</h4>
                            <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow border border-light-subtle">
                                <iframe src={movie.trailer} title="YouTube video" allowFullScreen></iframe>
                            </div>
                        </div>

                        {/* Review System */}
                        <div className="text-dark">
                            <h4 className="fw-bold mb-4 d-flex align-items-center"><MessageSquare size={24} className="text-danger me-2" /> Reviews</h4>

                            <div className="card bg-white border-light-subtle p-4 mb-4 shadow-sm">
                                <h6 className="fw-bold mb-3">Write a Review</h6>
                                <div className="d-flex gap-1 mb-3">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star
                                            key={s}
                                            size={24}
                                            className={`cursor-pointer ${userRating >= s ? 'text-warning fill-warning' : 'text-muted opacity-25'}`}
                                            onClick={() => setUserRating(s)}
                                        />
                                    ))}
                                </div>
                                <textarea className="form-control mb-3 text-dark bg-light" rows="3" placeholder="What did you think of the movie?"></textarea>
                                <button className="btn btn-danger btn-sm px-4">Post Review</button>
                            </div>

                            {reviews.map(rev => (
                                <div key={rev.id} className="card bg-white border-light-subtle p-4 mb-3 shadow-sm">
                                    <div className="d-flex justify-content-between mb-2">
                                        <h6 className="fw-bold m-0 text-dark">{rev.user}</h6>
                                        <span className="text-muted small">{rev.date}</span>
                                    </div>
                                    <div className="d-flex text-warning mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < rev.rating ? 'fill-warning' : 'opacity-25'} />
                                        ))}
                                    </div>
                                    <p className="text-dark mb-0 small">{rev.text}</p>
                                    <div className="mt-3 d-flex gap-3">
                                        <button className="btn btn-link link-light p-0 text-decoration-none small d-flex align-items-center"><ThumbsUp size={14} className="me-1" /> Helpful</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="bg-white p-4 rounded-4 border border-light-subtle shadow-sm sticky-top" style={{ top: '100px' }}>
                            <h5 className="fw-bold mb-4 text-dark">You May Also Like</h5>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="d-flex gap-3 mb-3 pb-3 border-bottom border-light-subtle border-opacity-25 align-items-center">
                                    <img src={`https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=200`} className="rounded shadow" style={{ width: '60px', height: '80px', objectFit: 'cover' }} alt="movie" />
                                    <div>
                                        <h6 className="mb-1 small fw-bold text-dark">The Dark Knight</h6>
                                        <span className="text-danger small"><Star size={12} className="fill-danger" /> 9.0</span>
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

export default MovieDetails;
