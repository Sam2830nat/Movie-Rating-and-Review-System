import React from 'react';
import { Film, Users, Award, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <div className="container mt-5 pt-5">
            <div className="row align-items-center mb-5">
                <div className="col-lg-6">
                    <h1 className="display-4 fw-bold mb-4 text-dark">About <span className="text-danger">Movie Central</span></h1>
                    <p className="lead text-dark opacity-75">
                        We are a community of movie lovers dedicated to providing authentic ratings and insightful reviews for every cinematic experience.
                    </p>
                    <p className="text-muted">
                        Launched in 2025, Movie Central has grown from a small blog to a comprehensive platform where users can discover, rate, and discuss their favorite films. Our mission is to bridge the gap between cinephiles and quality content.
                    </p>
                    <div className="row g-4 mt-2">
                        <div className="col-6">
                            <div className="d-flex align-items-center text-dark">
                                <div className="bg-danger p-2 rounded me-3 shadow-sm"><Users className="text-white" /></div>
                                <div>
                                    <h5 className="mb-0 fw-bold">10k+</h5>
                                    <p className="text-muted small mb-0">Active Users</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex align-items-center text-dark">
                                <div className="bg-danger p-2 rounded me-3 shadow-sm"><Film className="text-white" /></div>
                                <div>
                                    <h5 className="mb-0 fw-bold">5k+</h5>
                                    <p className="text-muted small mb-0">Movies</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 mt-5 mt-lg-0">
                    <img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800" alt="Cinema" className="img-fluid rounded-4 shadow-lg border border-light-subtle" />
                </div>
            </div>

            <div className="row g-4 mb-5 pb-5">
                <div className="col-md-4">
                    <div className="card h-100 p-4 text-center bg-white border-light-subtle shadow-sm">
                        <ShieldCheck size={48} className="text-danger mx-auto mb-3" />
                        <h4 className="fw-bold text-dark">Authentic Reviews</h4>
                        <p className="text-muted small">Every review on our platform is verified and moderate to ensure high-quality feedback.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 p-4 text-center bg-white border-light-subtle shadow-sm">
                        <Award size={48} className="text-danger mx-auto mb-3" />
                        <h4 className="fw-bold text-dark">Top Discovery</h4>
                        <p className="text-muted small">Easily find the highest rated movies of all time using our smart discovery filters.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 p-4 text-center bg-white border-light-subtle shadow-sm">
                        <Users size={48} className="text-danger mx-auto mb-3" />
                        <h4 className="fw-bold text-dark">Community First</h4>
                        <p className="text-muted small">Join a vibrant community of movie enthusiasts and share your thoughts on the latest releases.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
