import { useState } from 'react';
import './Header.scss';
import searchLogo from '../../../assets/image/Header/search.svg';
import cartLogo from '../../../assets/image/Header/cart.svg';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="header">
            <div className="container">
                <div className="header__content">
                    <nav className="header__nav">
                        <a className="header__site-logo" href="#home" onClick={() => setIsOpen(false)}>
                            Slick
                        </a>

                        <ul className={`header__list ${isOpen ? 'header__list--active' : ''}`}>
                            <li className="header__item"><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
                            <li className="header__item"><a href="#shop" onClick={() => setIsOpen(false)}>Shop</a></li>
                            <li className="header__item"><a href="#collection" onClick={() => setIsOpen(false)}>Collection</a></li>
                            <li className="header__item"><a href="#customize" onClick={() => setIsOpen(false)}>Customize</a></li>
                        </ul>

                        <div className="header__action">
                            <button className="header__search" type="button">
                                <img src={searchLogo} alt="search-image" />
                            </button>
                            <button className="header__cart" type="button">
                                <img src={cartLogo} alt="cart-image" />
                            </button>
                            <button
                                className={`header__menu ${isOpen ? 'header__menu--active' : ''}`}
                                type="button"
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle menu"
                            />
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
