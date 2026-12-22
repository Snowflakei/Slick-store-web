import React from 'react';
import './Footer.scss';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    <div className="footer__top">
                        <div className="footer__brand">
                            <h3>Slick</h3>
                            <p>
                                Comfortable everyday footwear crafted for movement, clean silhouettes, and all-day support.
                            </p>
                            <div className="footer__socials">
                                <a href="#facebook" ><i class="fa-brands fa-facebook-f"></i></a>
                                <a href="#instagram"><i class="fa-brands fa-instagram"></i></a>
                            </div>
                        </div>

                        <div className="footer__newsletter">
                            <p className="footer__label">Subscribe for news latter</p>
                            <form className="footer__form">
                                <input
                                    type="email"
                                    placeholder="Enter Email.."
                                />
                                <button type="submit">SUBSCRIBE</button>
                            </form>
                        </div>

                        <div className="footer__links">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#shop">Shop</a></li>
                                <li><a href="#category">Category</a></li>
                                <li><a href="#contact">Contact</a></li>
                                <li><a href="#privacy">Privacy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer__bottom">
                        <span className="footer__divider" />
                        <p>www.slick.com©all right reserve</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}