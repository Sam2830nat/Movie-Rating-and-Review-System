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
        poster: 'https://image.tmdb.org/t/p/original/9gk7Fn9sVAsS969O3wjUbrH0U3C.jpg',
        backdrop: 'https://image.tmdb.org/t/p/original/8ZTVqvKDv8Pj6C0vS5LBubmgI9j.jpg',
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
                <div className="position-absolute bottom-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, #0a0000, transparent)' }}></div>
            </div>

            <div className="container mt-n5 position-relative" style={{ marginTop: '-150px', zIndex: 10 }}>
                <div className="row">
                    <div className="col-md-4 col-lg-3">
                        <img src={movie.poster} className="img-fluid rounded-4 shadow-lg border border-secondary mb-4" alt={movie.title} />
                    </div>
                    <div className="col-md-8 col-lg-9 text-white d-flex flex-column justify-content-end pb-3">
                        <h1 className="display-3 fw-bold mb-1">{movie.title}</h1>
                        <div className="d-flex align-items-center gap-3 mb-3 text-white-50">
                            <span className="d-flex align-items-center"><Calendar size={18} className="me-1 text-danger" /> {movie.year}</span>
                            <span className="d-flex align-items-center"><Clock size={18} className="me-1 text-danger" /> {movie.duration}</span>
                            <span className="d-flex align-items-center"><Star size={18} className="me-1 text-warning fill-warning" /> {movie.rating} / 10</span>
                        </div>
                        <p className="lead mb-4 col-lg-8 opacity-75">{movie.description}</p>
                        <div className="d-flex gap-3">
                            <button className="btn btn-danger btn-lg px-4 d-flex align-items-center"><Play size={20} className="me-2" /> Watch Trailer</button>
                            <button className="btn btn-outline-light btn-lg px-4 d-flex align-items-center"><Plus size={20} className="me-2" /> Watchlist</button>
                        </div>
                    </div>
                </div>

                <div className="row mt-5">
                    <div className="col-lg-8">
                        <div className="bg-primary-red p-4 rounded-4 mb-4 border border-secondary">
                            <h4 className="fw-bold mb-4">Movie Info</h4>
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <p className="text-gray mb-1">Director</p>
                                    <p className="fw-bold">{movie.director}</p>
                                </div>
                                <div className="col-md-6">
                                    <p className="text-gray mb-1">Genre</p>
                                    <p className="fw-bold">{movie.genre}</p>
                                </div>
                                <div className="col-12">
                                    <p className="text-gray mb-1">Cast</p>
                                    <p className="fw-bold">{movie.cast}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-5">
                            <h4 className="fw-bold mb-4 d-flex align-items-center"><Play size={24} className="text-danger me-2" /> Official Trailer</h4>
                            <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow border border-secondary">
                                <iframe src={movie.trailer} title="YouTube video" allowFullScreen></iframe>
                            </div>
                        </div>

                        {/* Review System */}
                        <div>
                            <h4 className="fw-bold mb-4 d-flex align-items-center"><MessageSquare size={24} className="text-danger me-2" /> Reviews</h4>

                            <div className="card bg-dark border-secondary p-4 mb-4">
                                <h6 className="fw-bold mb-3">Write a Review</h6>
                                <div className="d-flex gap-1 mb-3">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star
                                            key={s}
                                            size={24}
                                            className={`cursor-pointer ${userRating >= s ? 'text-warning fill-warning' : 'text-gray text-opacity-25'}`}
                                            onClick={() => setUserRating(s)}
                                        />
                                    ))}
                                </div>
                                <textarea className="form-control mb-3" rows="3" placeholder="What did you think of the movie?"></textarea>
                                <button className="btn btn-danger btn-sm px-4">Post Review</button>
                            </div>

                            {reviews.map(rev => (
                                <div key={rev.id} className="card bg-primary-red border-secondary p-4 mb-3">
                                    <div className="d-flex justify-content-between mb-2">
                                        <h6 className="fw-bold m-0">{rev.user}</h6>
                                        <span className="text-gray small">{rev.date}</span>
                                    </div>
                                    <div className="d-flex text-warning mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < rev.rating ? 'fill-warning' : 'opacity-25'} />
                                        ))}
                                    </div>
                                    <p className="text-light mb-0 small">{rev.text}</p>
                                    <div className="mt-3 d-flex gap-3">
                                        <button className="btn btn-link link-light p-0 text-decoration-none small d-flex align-items-center"><ThumbsUp size={14} className="me-1" /> Helpful</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="bg-primary-red p-4 rounded-4 border border-secondary sticky-top" style={{ top: '100px' }}>
                            <h5 className="fw-bold mb-4">You May Also Like</h5>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="d-flex gap-3 mb-3 pb-3 border-bottom border-secondary border-opacity-25 align-items-center">
                                    <img src={`https://image.tmdb.org/t/p/w200/qJ2tW6WMUDp92SKyYw9Y77Y2O3n.jpg`} className="rounded shadow" style={{ width: '60px', height: '80px', objectFit: 'cover' }} alt="movie" />
                                    <div>
                                        <h6 className="mb-1 small fw-bold">The Dark Knight</h6>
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
