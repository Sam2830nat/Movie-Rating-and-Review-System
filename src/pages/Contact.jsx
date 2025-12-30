import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mt-5 pt-5">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <div className="card border-0 shadow-lg overflow-hidden">
                        <div className="row g-0">
                            <div className="col-md-5 bg-danger p-5 text-white d-flex flex-column justify-content-between">
                                <div>
                                    <h2 className="fw-bold mb-4">Contact Us</h2>
                                    <p className="opacity-75">Have questions or feedback? We'd love to hear from you. Reach out to our team anytime.</p>
                                </div>
                                <div className="mt-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <Mail className="me-3" size={20} />
                                        <span>support@moviecentral.com</span>
                                    </div>
                                    <div className="d-flex align-items-center mb-3">
                                        <Phone className="me-3" size={20} />
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <MapPin className="me-3" size={20} />
                                        <span>123 Movie Lane, Hollywood, CA</span>
                                    </div>
                                </div>
                                <div className="mt-5 pt-5">
                                    {/* Decorative element */}
                                    <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', position: 'absolute', bottom: '-20px', right: '-20px' }}></div>
                                </div>
                            </div>
                            <div className="col-md-7 p-5 bg-white">
                                <form>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label small text-muted">Full Name</label>
                                            <input type="text" className="form-control bg-light text-dark border-light-subtle" placeholder="John Doe" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small text-muted">Email Address</label>
                                            <input type="email" className="form-control bg-light text-dark border-light-subtle" placeholder="john@example.com" />
                                        </div>
                                        <div className="col-12 mt-3">
                                            <label className="form-label small text-muted">Subject</label>
                                            <select className="form-select bg-light text-dark border-light-subtle">
                                                <option>General Inquiry</option>
                                                <option>Technical Support</option>
                                                <option>Movie Submission</option>
                                                <option>Advertising</option>
                                            </select>
                                        </div>
                                        <div className="col-12 mt-3">
                                            <label className="form-label small text-muted">Message</label>
                                            <textarea className="form-control bg-light text-dark border-light-subtle" rows="5" placeholder="Your message here..."></textarea>
                                        </div>
                                        <div className="col-12 mt-4">
                                            <button type="submit" className="btn btn-danger w-100 py-3 fw-bold d-flex align-items-center justify-content-center shadow-sm">
                                                <Send size={18} className="me-2" /> SEND MESSAGE
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
